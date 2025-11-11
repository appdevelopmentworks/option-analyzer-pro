"""
ポートフォリオモデル定義
"""
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime


class Position(BaseModel):
    """オプションポジションモデル"""
    id: str = Field(..., description="ポジションID")
    ticker: str = Field(..., description="ティッカーシンボル")
    option_type: str = Field(..., description="オプションタイプ (call/put)")
    strike: float = Field(..., description="行使価格")
    expiration: str = Field(..., description="満期日 (YYYY-MM-DD)")
    quantity: int = Field(..., description="数量（正=ロング、負=ショート）")
    entry_price: float = Field(..., description="取得価格")
    current_price: Optional[float] = Field(None, description="現在価格")

    # 計算済みデータ
    unrealized_pnl: Optional[float] = Field(None, description="含み損益")
    delta: Optional[float] = Field(None, description="Delta")
    gamma: Optional[float] = Field(None, description="Gamma")
    theta: Optional[float] = Field(None, description="Theta")
    vega: Optional[float] = Field(None, description="Vega")
    rho: Optional[float] = Field(None, description="Rho")

    added_at: str = Field(default_factory=lambda: datetime.now().isoformat(), description="追加日時")

    class Config:
        json_schema_extra = {
            "example": {
                "id": "pos_123",
                "ticker": "AAPL",
                "option_type": "call",
                "strike": 150.0,
                "expiration": "2025-12-19",
                "quantity": 10,
                "entry_price": 5.50,
                "current_price": 6.25,
                "unrealized_pnl": 750.0,
                "delta": 6.2,
                "gamma": 0.35,
                "theta": -1.25,
                "vega": 12.3,
                "rho": 5.6,
                "added_at": "2025-11-10T10:30:00Z"
            }
        }


class PortfolioSummary(BaseModel):
    """ポートフォリオサマリーモデル"""
    total_value: float = Field(..., description="合計評価額")
    total_cost: float = Field(..., description="合計取得コスト")
    total_pnl: float = Field(..., description="合計損益")
    total_pnl_percent: float = Field(..., description="損益率(%)")

    # 合計Greeks
    total_delta: float = Field(0.0, description="合計Delta")
    total_gamma: float = Field(0.0, description="合計Gamma")
    total_theta: float = Field(0.0, description="合計Theta")
    total_vega: float = Field(0.0, description="合計Vega")
    total_rho: float = Field(0.0, description="合計Rho")

    position_count: int = Field(..., description="ポジション数")

    class Config:
        json_schema_extra = {
            "example": {
                "total_value": 62500.0,
                "total_cost": 55000.0,
                "total_pnl": 7500.0,
                "total_pnl_percent": 13.64,
                "total_delta": 125.5,
                "total_gamma": 8.75,
                "total_theta": -45.2,
                "total_vega": 320.5,
                "total_rho": 180.3,
                "position_count": 15
            }
        }


class Portfolio(BaseModel):
    """ポートフォリオモデル"""
    id: str = Field(..., description="ポートフォリオID")
    name: str = Field(..., description="ポートフォリオ名")
    description: Optional[str] = Field(None, description="説明")
    positions: List[Position] = Field(default_factory=list, description="ポジションリスト")
    summary: Optional[PortfolioSummary] = Field(None, description="サマリー")
    created_at: str = Field(default_factory=lambda: datetime.now().isoformat(), description="作成日時")
    updated_at: str = Field(default_factory=lambda: datetime.now().isoformat(), description="更新日時")

    class Config:
        json_schema_extra = {
            "example": {
                "id": "port_123",
                "name": "メインポートフォリオ",
                "description": "長期保有用",
                "positions": [],
                "created_at": "2025-11-10T10:00:00Z",
                "updated_at": "2025-11-10T15:30:00Z"
            }
        }


class AddPositionRequest(BaseModel):
    """ポジション追加リクエスト"""
    ticker: str = Field(..., description="ティッカーシンボル")
    option_type: str = Field(..., description="オプションタイプ (call/put)")
    strike: float = Field(..., description="行使価格")
    expiration: str = Field(..., description="満期日 (YYYY-MM-DD)")
    quantity: int = Field(..., description="数量（正=ロング、負=ショート）")
    entry_price: float = Field(..., description="取得価格")

    class Config:
        json_schema_extra = {
            "example": {
                "ticker": "AAPL",
                "option_type": "call",
                "strike": 150.0,
                "expiration": "2025-12-19",
                "quantity": 10,
                "entry_price": 5.50
            }
        }


class UpdatePositionRequest(BaseModel):
    """ポジション更新リクエスト"""
    quantity: Optional[int] = Field(None, description="数量")
    entry_price: Optional[float] = Field(None, description="取得価格")
