"""
APIルーターの統合
"""
from fastapi import APIRouter
from app.api.v1.endpoints import tickers, options, favorites, settings, cache, export, portfolio

# メインルーター
api_router = APIRouter()

# 各エンドポイントを登録
api_router.include_router(
    tickers.router,
    prefix="/tickers",
    tags=["tickers"]
)

api_router.include_router(
    options.router,
    prefix="/options",
    tags=["options"]
)

api_router.include_router(
    favorites.router,
    prefix="/favorites",
    tags=["favorites"]
)

api_router.include_router(
    settings.router,
    prefix="/settings",
    tags=["settings"]
)

api_router.include_router(
    cache.router,
    prefix="/cache",
    tags=["cache"]
)

api_router.include_router(
    export.router,
    prefix="/export",
    tags=["export"]
)

api_router.include_router(
    portfolio.router,
    prefix="/portfolio",
    tags=["portfolio"]
)
