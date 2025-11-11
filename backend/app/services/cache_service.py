"""
キャッシュサービス
APIレスポンスをメモリにキャッシュしてパフォーマンスを向上
"""
import time
from typing import Optional, Dict, Any, Tuple
from datetime import datetime, timedelta
import hashlib
import json
import logging

logger = logging.getLogger(__name__)


class CacheService:
    """メモリベースのキャッシュサービス"""

    # クラス変数としてキャッシュを保持
    _cache: Dict[str, Tuple[Any, float]] = {}

    # デフォルトのTTL（秒）
    DEFAULT_TTL = 300  # 5分
    OPTION_CHAIN_TTL = 180  # 3分（オプションデータは短めに）
    STOCK_INFO_TTL = 300  # 5分
    VOLATILITY_TTL = 600  # 10分（ボラティリティは長めに）

    @classmethod
    def _generate_key(cls, prefix: str, params: Dict[str, Any]) -> str:
        """
        キャッシュキーを生成

        Args:
            prefix: キーのプレフィックス（例: "option_chain", "stock_info"）
            params: キャッシュするデータのパラメータ

        Returns:
            str: ハッシュ化されたキャッシュキー
        """
        # パラメータをソートして一貫性のあるキーを生成
        sorted_params = json.dumps(params, sort_keys=True)
        hash_value = hashlib.md5(sorted_params.encode()).hexdigest()
        return f"{prefix}:{hash_value}"

    @classmethod
    def get(cls, prefix: str, params: Dict[str, Any]) -> Optional[Any]:
        """
        キャッシュからデータを取得

        Args:
            prefix: キーのプレフィックス
            params: パラメータ

        Returns:
            Optional[Any]: キャッシュされたデータ、または None
        """
        key = cls._generate_key(prefix, params)

        if key in cls._cache:
            data, expiry_time = cls._cache[key]

            # 有効期限をチェック
            if time.time() < expiry_time:
                logger.info(f"Cache HIT: {key}")
                return data
            else:
                # 期限切れのデータを削除
                logger.info(f"Cache EXPIRED: {key}")
                del cls._cache[key]

        logger.info(f"Cache MISS: {key}")
        return None

    @classmethod
    def set(
        cls,
        prefix: str,
        params: Dict[str, Any],
        data: Any,
        ttl: Optional[int] = None
    ) -> None:
        """
        データをキャッシュに保存

        Args:
            prefix: キーのプレフィックス
            params: パラメータ
            data: キャッシュするデータ
            ttl: 有効期限（秒）、Noneの場合はDEFAULT_TTLを使用
        """
        if ttl is None:
            ttl = cls.DEFAULT_TTL

        key = cls._generate_key(prefix, params)
        expiry_time = time.time() + ttl

        cls._cache[key] = (data, expiry_time)
        logger.info(f"Cache SET: {key} (TTL: {ttl}s)")

    @classmethod
    def invalidate(cls, prefix: str, params: Dict[str, Any]) -> bool:
        """
        特定のキャッシュを無効化

        Args:
            prefix: キーのプレフィックス
            params: パラメータ

        Returns:
            bool: 削除に成功した場合True
        """
        key = cls._generate_key(prefix, params)

        if key in cls._cache:
            del cls._cache[key]
            logger.info(f"Cache INVALIDATED: {key}")
            return True

        return False

    @classmethod
    def invalidate_by_prefix(cls, prefix: str) -> int:
        """
        指定されたプレフィックスを持つすべてのキャッシュを無効化

        Args:
            prefix: キーのプレフィックス

        Returns:
            int: 削除されたキャッシュの数
        """
        keys_to_delete = [
            key for key in cls._cache.keys()
            if key.startswith(f"{prefix}:")
        ]

        for key in keys_to_delete:
            del cls._cache[key]

        logger.info(f"Cache INVALIDATED {len(keys_to_delete)} entries with prefix: {prefix}")
        return len(keys_to_delete)

    @classmethod
    def clear_all(cls) -> int:
        """
        すべてのキャッシュをクリア

        Returns:
            int: 削除されたキャッシュの数
        """
        count = len(cls._cache)
        cls._cache.clear()
        logger.info(f"Cache CLEARED: {count} entries")
        return count

    @classmethod
    def cleanup_expired(cls) -> int:
        """
        期限切れのキャッシュを削除

        Returns:
            int: 削除されたキャッシュの数
        """
        current_time = time.time()
        keys_to_delete = [
            key for key, (_, expiry_time) in cls._cache.items()
            if current_time >= expiry_time
        ]

        for key in keys_to_delete:
            del cls._cache[key]

        if keys_to_delete:
            logger.info(f"Cache CLEANUP: {len(keys_to_delete)} expired entries removed")

        return len(keys_to_delete)

    @classmethod
    def get_stats(cls) -> Dict[str, Any]:
        """
        キャッシュの統計情報を取得

        Returns:
            Dict[str, Any]: 統計情報
        """
        current_time = time.time()
        active_entries = sum(
            1 for _, expiry_time in cls._cache.values()
            if current_time < expiry_time
        )
        expired_entries = len(cls._cache) - active_entries

        # プレフィックスごとの集計
        prefix_counts = {}
        for key in cls._cache.keys():
            prefix = key.split(':')[0]
            prefix_counts[prefix] = prefix_counts.get(prefix, 0) + 1

        return {
            "total_entries": len(cls._cache),
            "active_entries": active_entries,
            "expired_entries": expired_entries,
            "prefix_breakdown": prefix_counts,
            "timestamp": datetime.now().isoformat()
        }
