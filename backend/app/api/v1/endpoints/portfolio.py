"""
ポートフォリオ管理APIエンドポイント
"""
from fastapi import APIRouter, HTTPException, Path, Body
from typing import List
from app.models.portfolio import Portfolio, AddPositionRequest, UpdatePositionRequest
from app.services.portfolio_service import PortfolioService
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("", response_model=List[Portfolio])
async def get_portfolios():
    """
    すべてのポートフォリオを取得
    """
    try:
        portfolios = PortfolioService.get_all_portfolios()
        return portfolios
    except Exception as e:
        logger.error(f"Error in get_portfolios: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{portfolio_id}", response_model=Portfolio)
async def get_portfolio(portfolio_id: str = Path(..., description="ポートフォリオID")):
    """
    IDでポートフォリオを取得し、最新価格で更新
    """
    try:
        portfolio = PortfolioService.get_portfolio_by_id(portfolio_id)

        if not portfolio:
            raise HTTPException(status_code=404, detail="Portfolio not found")

        # 価格を更新
        portfolio = await PortfolioService.update_portfolio_prices(portfolio)

        return portfolio
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_portfolio: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("", response_model=Portfolio)
async def create_portfolio(
    name: str = Body(..., description="ポートフォリオ名", embed=True),
    description: str = Body(None, description="説明", embed=True)
):
    """
    新しいポートフォリオを作成
    """
    try:
        portfolio = PortfolioService.create_portfolio(name=name, description=description)
        return portfolio
    except Exception as e:
        logger.error(f"Error in create_portfolio: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{portfolio_id}")
async def delete_portfolio(portfolio_id: str = Path(..., description="ポートフォリオID")):
    """
    ポートフォリオを削除
    """
    try:
        success = PortfolioService.delete_portfolio(portfolio_id)

        if not success:
            raise HTTPException(status_code=404, detail="Portfolio not found")

        return {"message": "Portfolio deleted successfully"}
    except Exception as e:
        logger.error(f"Error in delete_portfolio: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{portfolio_id}/positions", response_model=Portfolio)
async def add_position(
    portfolio_id: str = Path(..., description="ポートフォリオID"),
    position: AddPositionRequest = Body(..., description="追加するポジション")
):
    """
    ポジションを追加
    """
    try:
        portfolio = await PortfolioService.add_position(portfolio_id, position)
        return portfolio
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        logger.error(f"Error in add_position: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{portfolio_id}/positions/{position_id}", response_model=Portfolio)
async def remove_position(
    portfolio_id: str = Path(..., description="ポートフォリオID"),
    position_id: str = Path(..., description="ポジションID")
):
    """
    ポジションを削除
    """
    try:
        portfolio = PortfolioService.remove_position(portfolio_id, position_id)
        return portfolio
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        logger.error(f"Error in remove_position: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{portfolio_id}/refresh", response_model=Portfolio)
async def refresh_portfolio(portfolio_id: str = Path(..., description="ポートフォリオID")):
    """
    ポートフォリオの価格とGreeksを最新データで更新
    """
    try:
        portfolio = PortfolioService.get_portfolio_by_id(portfolio_id)

        if not portfolio:
            raise HTTPException(status_code=404, detail="Portfolio not found")

        # 価格を更新
        portfolio = await PortfolioService.update_portfolio_prices(portfolio)

        # 更新したポートフォリオを保存
        portfolios = PortfolioService.load_portfolios()
        for i, p in enumerate(portfolios):
            if p.id == portfolio_id:
                portfolios[i] = portfolio
                break

        PortfolioService.save_portfolios(portfolios)

        return portfolio
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in refresh_portfolio: {e}")
        raise HTTPException(status_code=500, detail=str(e))
