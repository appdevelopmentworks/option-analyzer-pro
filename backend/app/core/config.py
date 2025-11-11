"""
アプリケーション設定
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """アプリケーション設定"""

    # アプリケーション情報
    APP_NAME: str = "Option Analyzer Pro API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    # CORS設定
    ALLOWED_ORIGINS: str = "http://localhost:3000"

    # データディレクトリ
    DATA_DIR: str = "./data"
    CACHE_DIR: str = "./data/cache"

    # レート制限
    RATE_LIMIT_GENERAL: str = "100/minute"
    RATE_LIMIT_DATA: str = "30/minute"
    RATE_LIMIT_CALC: str = "50/minute"

    @property
    def allowed_origins_list(self) -> List[str]:
        """CORS許可オリジンをリストで取得"""
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",")]

    class Config:
        env_file = ".env"
        case_sensitive = True


# グローバル設定インスタンス
settings = Settings()
