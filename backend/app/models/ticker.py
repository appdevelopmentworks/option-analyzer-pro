"""
Tickerモデル定義
"""
from pydantic import BaseModel, Field
from typing import Optional


class Ticker(BaseModel):
    """銘柄情報モデル"""
    ticker: str = Field(..., description="ティッカーシンボル")
    name: str = Field(..., description="会社名")
    sector: str = Field(default="", description="セクター")
    industry: str = Field(default="", description="業種")
    list: str = Field(default="", description="所属リスト")
    market_cap: Optional[float] = Field(None, description="時価総額")

    class Config:
        json_schema_extra = {
            "example": {
                "ticker": "AAPL",
                "name": "Apple Inc.",
                "sector": "Technology",
                "industry": "Consumer Electronics",
                "list": "S&P 500",
                "market_cap": 3000000000000
            }
        }


class TickerListResponse(BaseModel):
    """銘柄リストレスポンスモデル"""
    data: list[Ticker]
    pagination: dict = Field(
        default_factory=dict,
        description="ページネーション情報"
    )


class TickerSearchRequest(BaseModel):
    """銘柄検索リクエストモデル"""
    query: str = Field(..., description="検索クエリ")
    sources: list[str] = Field(
        default=["sp500"],
        description="データソース"
    )
    filters: dict = Field(default_factory=dict, description="フィルター条件")
