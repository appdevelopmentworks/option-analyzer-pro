"""
キャッシュ管理APIエンドポイント
"""
from fastapi import APIRouter, HTTPException
from app.services.cache_service import CacheService
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/stats")
async def get_cache_stats():
    """
    キャッシュの統計情報を取得

    - **total_entries**: 総キャッシュエントリ数
    - **active_entries**: 有効なエントリ数
    - **expired_entries**: 期限切れエントリ数
    - **prefix_breakdown**: プレフィックス別の内訳
    """
    try:
        stats = CacheService.get_stats()
        return stats
    except Exception as e:
        logger.error(f"Error getting cache stats: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/cleanup")
async def cleanup_expired_cache():
    """
    期限切れのキャッシュをクリーンアップ

    Returns:
        削除されたエントリ数
    """
    try:
        removed_count = CacheService.cleanup_expired()
        return {
            "message": "Expired cache entries cleaned up",
            "removed_count": removed_count
        }
    except Exception as e:
        logger.error(f"Error cleaning up cache: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/clear")
async def clear_all_cache():
    """
    すべてのキャッシュをクリア

    **注意**: この操作は慎重に実行してください
    """
    try:
        removed_count = CacheService.clear_all()
        return {
            "message": "All cache entries cleared",
            "removed_count": removed_count
        }
    except Exception as e:
        logger.error(f"Error clearing cache: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{prefix}")
async def invalidate_cache_by_prefix(prefix: str):
    """
    特定のプレフィックスを持つキャッシュを無効化

    - **prefix**: キャッシュプレフィックス（例: option_chain, volatility）
    """
    try:
        removed_count = CacheService.invalidate_by_prefix(prefix)
        return {
            "message": f"Cache entries with prefix '{prefix}' invalidated",
            "removed_count": removed_count
        }
    except Exception as e:
        logger.error(f"Error invalidating cache with prefix {prefix}: {e}")
        raise HTTPException(status_code=500, detail=str(e))
