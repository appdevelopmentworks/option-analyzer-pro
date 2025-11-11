"""
銘柄リスト取得APIエンドポイント
"""
from fastapi import APIRouter, Query, HTTPException
from typing import Optional
from app.models.ticker import Ticker, TickerListResponse
from app.services.ticker_loader import TickerLoaderService
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/list", response_model=TickerListResponse)
async def get_ticker_list(
    source: str = Query(..., description="データソース (sp500, sp400, nasdaq, popular)"),
    search: Optional[str] = Query(None, description="検索クエリ"),
    sector: Optional[str] = Query(None, description="セクターフィルター"),
    page: int = Query(1, ge=1, description="ページ番号"),
    limit: int = Query(50, ge=1, le=500, description="1ページあたりの件数")
):
    """
    銘柄リストを取得

    - **source**: データソース (sp500, sp400, nasdaq, popular)
    - **search**: 検索クエリ（オプション）
    - **sector**: セクターフィルター（オプション）
    - **page**: ページ番号
    - **limit**: 1ページあたりの件数
    """
    try:
        # 銘柄リストを取得
        tickers = await TickerLoaderService.get_tickers_by_source(source)

        if not tickers:
            raise HTTPException(
                status_code=404,
                detail=f"No tickers found for source: {source}"
            )

        # 検索フィルター適用
        if search:
            tickers = TickerLoaderService.search_tickers(tickers, search, sector)

        # セクターフィルター適用
        elif sector:
            tickers = [t for t in tickers if t.sector == sector]

        # ページネーション
        total = len(tickers)
        start = (page - 1) * limit
        end = start + limit
        paginated_tickers = tickers[start:end]

        pagination = {
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": (total + limit - 1) // limit
        }

        return TickerListResponse(data=paginated_tickers, pagination=pagination)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_ticker_list: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/search")
async def search_tickers(
    query: str = Query(..., min_length=1, description="検索クエリ"),
    sources: str = Query("sp500", description="データソース（カンマ区切り）"),
    sector: Optional[str] = Query(None, description="セクターフィルター")
):
    """
    複数のソースから銘柄を検索

    - **query**: 検索クエリ
    - **sources**: データソース（カンマ区切り、例: sp500,nasdaq）
    - **sector**: セクターフィルター（オプション）
    """
    try:
        source_list = [s.strip() for s in sources.split(",")]
        all_tickers = []

        # 各ソースから銘柄を取得
        for source in source_list:
            tickers = await TickerLoaderService.get_tickers_by_source(source)
            all_tickers.extend(tickers)

        # 重複を削除（ティッカーシンボルでユニーク化）
        unique_tickers = {t.ticker: t for t in all_tickers}.values()

        # 検索実行
        results = TickerLoaderService.search_tickers(
            list(unique_tickers), query, sector
        )

        return {
            "data": results,
            "count": len(results)
        }

    except Exception as e:
        logger.error(f"Error in search_tickers: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/sectors")
async def get_sectors(
    source: str = Query("sp500", description="データソース")
):
    """
    利用可能なセクターのリストを取得

    - **source**: データソース
    """
    try:
        tickers = await TickerLoaderService.get_tickers_by_source(source)

        # セクターを抽出してユニーク化
        sectors = sorted(set(t.sector for t in tickers if t.sector))

        return {
            "sectors": sectors,
            "count": len(sectors)
        }

    except Exception as e:
        logger.error(f"Error in get_sectors: {e}")
        raise HTTPException(status_code=500, detail=str(e))
