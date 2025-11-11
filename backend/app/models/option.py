"""
Optionモデル定義
"""
from pydantic import BaseModel, Field
from typing import Optional


class OptionData(BaseModel):
    """オプションデータモデル"""
    strike: float = Field(..., description="行使価格")
    last_price: float = Field(..., description="最終取引価格")
    bid: float = Field(..., description="買値")
    ask: float = Field(..., description="売値")
    volume: int = Field(..., description="出来高")
    open_interest: int = Field(..., description="建玉")
    implied_volatility: float = Field(..., description="インプライドボラティリティ")
    in_the_money: bool = Field(..., description="イン・ザ・マネーかどうか")
    theoretical_price: Optional[float] = Field(None, description="理論価格")
    price_difference: Optional[float] = Field(None, description="価格差")
    theoretical_ratio: Optional[float] = Field(None, description="理論価格比率(%)")
    greeks: Optional[dict] = Field(None, description="グリークス (delta, gamma, theta, vega, rho)")

    class Config:
        json_schema_extra = {
            "example": {
                "strike": 180.0,
                "last_price": 5.25,
                "bid": 5.20,
                "ask": 5.30,
                "volume": 1250,
                "open_interest": 5000,
                "implied_volatility": 0.28,
                "in_the_money": False,
                "theoretical_price": 5.10,
                "price_difference": 0.15,
                "theoretical_ratio": 97.14
            }
        }


class OptionChain(BaseModel):
    """オプションチェーンモデル"""
    ticker: str = Field(..., description="ティッカーシンボル")
    underlying_price: float = Field(..., description="原資産価格")
    expiration: str = Field(..., description="満期日 (YYYY-MM-DD)")
    days_to_expiration: int = Field(..., description="満期までの日数")
    dividend_yield: float = Field(..., description="配当利回り")
    historical_volatility: float = Field(..., description="ヒストリカルボラティリティ")
    available_expirations: list[str] = Field(..., description="利用可能な満期日リスト")
    calls: list[OptionData] = Field(default_factory=list, description="コールオプション")
    puts: list[OptionData] = Field(default_factory=list, description="プットオプション")

    class Config:
        json_schema_extra = {
            "example": {
                "ticker": "AAPL",
                "underlying_price": 180.50,
                "expiration": "2025-12-19",
                "days_to_expiration": 40,
                "dividend_yield": 0.0055,
                "historical_volatility": 0.25,
                "available_expirations": ["2025-11-15", "2025-12-19", "2026-01-16"],
                "calls": [],
                "puts": []
            }
        }


class CalculateRequest(BaseModel):
    """理論価格計算リクエストモデル"""
    underlying_price: float = Field(..., description="原資産価格")
    strike_price: float = Field(..., description="行使価格")
    volatility: float = Field(..., description="ボラティリティ")
    risk_free_rate: float = Field(..., description="無リスク金利")
    time_to_expiration: float = Field(..., description="満期までの時間（年）")
    option_type: str = Field(..., description="オプションタイプ (call/put)")
    dividend_yield: float = Field(default=0.0, description="配当利回り")
    model: str = Field(default="american", description="計算モデル (european/american)")
    binomial_steps: int = Field(default=100, description="二項ツリーのステップ数")

    class Config:
        json_schema_extra = {
            "example": {
                "underlying_price": 180.50,
                "strike_price": 180.0,
                "volatility": 0.25,
                "risk_free_rate": 0.04478,
                "time_to_expiration": 0.1096,
                "option_type": "call",
                "dividend_yield": 0.0055,
                "model": "american",
                "binomial_steps": 100
            }
        }


class CalculateResponse(BaseModel):
    """理論価格計算レスポンスモデル"""
    theoretical_price: float = Field(..., description="理論価格")
    model_used: str = Field(..., description="使用したモデル")
    greeks: Optional[dict] = Field(None, description="グリークス")

    class Config:
        json_schema_extra = {
            "example": {
                "theoretical_price": 5.10,
                "model_used": "american",
                "greeks": {
                    "delta": 0.52,
                    "gamma": 0.04,
                    "theta": -0.03,
                    "vega": 0.15,
                    "rho": 0.08
                }
            }
        }


class PutCallRatio(BaseModel):
    """プットコールレシオモデル"""
    ticker: str = Field(..., description="ティッカーシンボル")
    expiration: str = Field(..., description="満期日 (YYYY-MM-DD)")

    # 出来高ベースのレシオ
    put_volume: int = Field(..., description="プット総出来高")
    call_volume: int = Field(..., description="コール総出来高")
    volume_ratio: float = Field(..., description="出来高比率 (Put/Call)")

    # 建玉ベースのレシオ
    put_open_interest: int = Field(..., description="プット総建玉")
    call_open_interest: int = Field(..., description="コール総建玉")
    open_interest_ratio: float = Field(..., description="建玉比率 (Put/Call)")

    # 市場センチメント分析
    sentiment: str = Field(..., description="市場センチメント (bullish/neutral/bearish)")
    sentiment_strength: str = Field(..., description="センチメント強度 (weak/moderate/strong)")

    # 追加統計情報
    total_volume: int = Field(..., description="総出来高")
    total_open_interest: int = Field(..., description="総建玉")

    # ATMオプションのレシオ（より重要）
    atm_put_volume: int = Field(..., description="ATMプット出来高")
    atm_call_volume: int = Field(..., description="ATMコール出来高")
    atm_volume_ratio: Optional[float] = Field(None, description="ATM出来高比率 (Put/Call)")

    class Config:
        json_schema_extra = {
            "example": {
                "ticker": "AAPL",
                "expiration": "2025-12-19",
                "put_volume": 125000,
                "call_volume": 180000,
                "volume_ratio": 0.69,
                "put_open_interest": 450000,
                "call_open_interest": 520000,
                "open_interest_ratio": 0.87,
                "sentiment": "bullish",
                "sentiment_strength": "moderate",
                "total_volume": 305000,
                "total_open_interest": 970000,
                "atm_put_volume": 15000,
                "atm_call_volume": 22000,
                "atm_volume_ratio": 0.68
            }
        }
