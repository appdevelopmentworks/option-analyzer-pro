"""
Settingsモデル定義
"""
from pydantic import BaseModel, Field


class Settings(BaseModel):
    """設定モデル"""
    risk_free_rate: float = Field(default=0.04478, description="無リスク金利")
    volatility_period: int = Field(default=20, description="ボラティリティ計算期間（日）")
    binomial_steps: int = Field(default=100, description="二項ツリーのステップ数")
    default_option_type: str = Field(default="call", description="デフォルトオプションタイプ")
    theme: str = Field(default="light", description="テーマ (light/dark)")

    class Config:
        json_schema_extra = {
            "example": {
                "risk_free_rate": 0.04478,
                "volatility_period": 20,
                "binomial_steps": 100,
                "default_option_type": "call",
                "theme": "light"
            }
        }


class Favorite(BaseModel):
    """お気に入り銘柄モデル"""
    ticker: str = Field(..., description="ティッカーシンボル")
    name: str = Field(..., description="会社名")
    added_at: str = Field(..., description="追加日時")

    class Config:
        json_schema_extra = {
            "example": {
                "ticker": "AAPL",
                "name": "Apple Inc.",
                "added_at": "2025-11-10T10:30:00Z"
            }
        }
