"""
お気に入り管理APIエンドポイント
"""
from fastapi import APIRouter, HTTPException, Path
from typing import List
from app.models.settings import Favorite
from datetime import datetime
import json
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

# データファイルパス
DATA_DIR = os.getenv("DATA_DIR", "./data")
FAVORITES_FILE = os.path.join(DATA_DIR, "favorites.json")


def load_favorites() -> List[Favorite]:
    """お気に入りをファイルから読み込む"""
    try:
        if not os.path.exists(FAVORITES_FILE):
            return []

        with open(FAVORITES_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
            return [Favorite(**item) for item in data]
    except Exception as e:
        logger.error(f"Error loading favorites: {e}")
        return []


def save_favorites(favorites: List[Favorite]):
    """お気に入りをファイルに保存"""
    try:
        os.makedirs(DATA_DIR, exist_ok=True)

        data = [fav.model_dump() for fav in favorites]
        with open(FAVORITES_FILE, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
    except Exception as e:
        logger.error(f"Error saving favorites: {e}")
        raise


@router.get("", response_model=dict)
async def get_favorites():
    """
    お気に入り銘柄のリストを取得
    """
    try:
        favorites = load_favorites()
        return {
            "favorites": favorites,
            "count": len(favorites)
        }
    except Exception as e:
        logger.error(f"Error in get_favorites: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("")
async def add_favorite(
    ticker: str,
    name: str = ""
):
    """
    お気に入りに銘柄を追加

    - **ticker**: ティッカーシンボル
    - **name**: 会社名（オプション）
    """
    try:
        ticker = ticker.upper()
        favorites = load_favorites()

        # 既に存在するかチェック
        if any(fav.ticker == ticker for fav in favorites):
            raise HTTPException(
                status_code=400,
                detail=f"Ticker {ticker} is already in favorites"
            )

        # 会社名が指定されていない場合はyfinanceから取得
        if not name:
            try:
                import yfinance as yf
                stock = yf.Ticker(ticker)
                name = stock.info.get('longName', ticker)
            except:
                name = ticker

        # 新しいお気に入りを追加
        new_favorite = Favorite(
            ticker=ticker,
            name=name,
            added_at=datetime.now().isoformat()
        )
        favorites.append(new_favorite)

        save_favorites(favorites)

        return {
            "message": "Successfully added to favorites",
            "ticker": ticker,
            "added_at": new_favorite.added_at
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in add_favorite: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{ticker}")
async def remove_favorite(
    ticker: str = Path(..., description="ティッカーシンボル")
):
    """
    お気に入りから銘柄を削除

    - **ticker**: ティッカーシンボル
    """
    try:
        ticker = ticker.upper()
        favorites = load_favorites()

        # 銘柄を検索して削除
        original_count = len(favorites)
        favorites = [fav for fav in favorites if fav.ticker != ticker]

        if len(favorites) == original_count:
            raise HTTPException(
                status_code=404,
                detail=f"Ticker {ticker} not found in favorites"
            )

        save_favorites(favorites)

        return {
            "message": "Successfully removed from favorites",
            "ticker": ticker
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in remove_favorite: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("")
async def clear_favorites():
    """
    お気に入りをすべてクリア
    """
    try:
        save_favorites([])
        return {
            "message": "Successfully cleared all favorites"
        }
    except Exception as e:
        logger.error(f"Error in clear_favorites: {e}")
        raise HTTPException(status_code=500, detail=str(e))
