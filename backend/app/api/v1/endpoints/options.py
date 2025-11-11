"""
オプションデータ取得・計算APIエンドポイント
"""
from fastapi import APIRouter, Path, Query, HTTPException
from typing import Optional
from app.models.option import OptionChain, CalculateRequest, CalculateResponse, PutCallRatio
from app.services.option_calculator import OptionCalculatorService
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/{ticker}", response_model=OptionChain)
async def get_option_chain(
    ticker: str = Path(..., description="ティッカーシンボル"),
    expiration: Optional[str] = Query(None, description="満期日 (YYYY-MM-DD)"),
    risk_free_rate: float = Query(0.04478, description="無リスク金利"),
    volatility_period: int = Query(20, ge=5, le=100, description="ボラティリティ計算期間（日）"),
    binomial_steps: int = Query(100, ge=10, le=500, description="二項ツリーのステップ数")
):
    """
    オプションチェーンを取得し、理論価格を計算

    - **ticker**: ティッカーシンボル（例: AAPL）
    - **expiration**: 満期日（オプション、YYYY-MM-DD形式）
    - **risk_free_rate**: 無リスク金利
    - **volatility_period**: ボラティリティ計算期間
    - **binomial_steps**: 二項ツリーのステップ数
    """
    try:
        ticker = ticker.upper()

        option_chain = await OptionCalculatorService.get_option_chain(
            ticker=ticker,
            expiration=expiration,
            risk_free_rate=risk_free_rate,
            volatility_period=volatility_period,
            binomial_steps=binomial_steps
        )

        if not option_chain:
            raise HTTPException(
                status_code=429,
                detail="Yahoo Finance APIのレート制限に達しました。しばらく待ってから再度お試しください。"
            )

        return option_chain

    except HTTPException:
        raise
    except Exception as e:
        error_msg = str(e)
        # レート制限エラーの検出
        if "429" in error_msg or "Too Many Requests" in error_msg or "Expecting value" in error_msg:
            logger.warning(f"Rate limited for {ticker}: {e}")
            raise HTTPException(
                status_code=429,
                detail="Yahoo Finance APIのレート制限に達しました。しばらく待ってから再度お試しください。"
            )
        else:
            logger.error(f"Error in get_option_chain: {e}")
            raise HTTPException(status_code=500, detail=str(e))


@router.post("/calculate", response_model=CalculateResponse)
async def calculate_option_price(request: CalculateRequest):
    """
    指定されたパラメータでオプション理論価格を計算

    - **request**: 計算パラメータ
    """
    try:
        if request.model == "european":
            # Black-Scholesモデル
            price = OptionCalculatorService.black_scholes(
                S=request.underlying_price,
                K=request.strike_price,
                T=request.time_to_expiration,
                r=request.risk_free_rate,
                sigma=request.volatility,
                q=request.dividend_yield,
                option_type=request.option_type
            )
        else:  # american
            # 二項ツリーモデル
            price = OptionCalculatorService.binomial_tree(
                S=request.underlying_price,
                K=request.strike_price,
                T=request.time_to_expiration,
                r=request.risk_free_rate,
                sigma=request.volatility,
                q=request.dividend_yield,
                option_type=request.option_type,
                n=request.binomial_steps
            )

        # グリークスを計算
        greeks = OptionCalculatorService.calculate_greeks(
            S=request.underlying_price,
            K=request.strike_price,
            T=request.time_to_expiration,
            r=request.risk_free_rate,
            sigma=request.volatility,
            q=request.dividend_yield,
            option_type=request.option_type
        )

        return CalculateResponse(
            theoretical_price=round(price, 2),
            model_used=request.model,
            greeks=greeks
        )

    except Exception as e:
        logger.error(f"Error in calculate_option_price: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{ticker}/volatility")
async def get_historical_volatility(
    ticker: str = Path(..., description="ティッカーシンボル"),
    period: int = Query(20, ge=5, le=100, description="計算期間（日）"),
    days: int = Query(35, ge=10, le=200, description="取得する履歴日数")
):
    """
    ヒストリカルボラティリティを取得

    - **ticker**: ティッカーシンボル
    - **period**: 計算期間（日）
    - **days**: 取得する履歴日数
    """
    try:
        ticker = ticker.upper()

        volatility = OptionCalculatorService.calculate_historical_volatility(
            ticker=ticker,
            period=period,
            days=days
        )

        from datetime import datetime
        return {
            "ticker": ticker,
            "historical_volatility": round(volatility, 4),
            "period": period,
            "calculation_date": datetime.now().strftime("%Y-%m-%d")
        }

    except Exception as e:
        logger.error(f"Error in get_historical_volatility: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{ticker}/expirations")
async def get_available_expirations(
    ticker: str = Path(..., description="ティッカーシンボル")
):
    """
    利用可能な満期日のリストを取得

    - **ticker**: ティッカーシンボル
    """
    try:
        import yfinance as yf
        import time

        ticker = ticker.upper()

        # リトライロジック（3回まで試行）
        max_retries = 3
        retry_delay = 2  # 秒

        for attempt in range(max_retries):
            try:
                stock = yf.Ticker(ticker)
                expirations = list(stock.options)

                if not expirations:
                    raise HTTPException(
                        status_code=404,
                        detail=f"No options available for ticker: {ticker}"
                    )

                return {
                    "ticker": ticker,
                    "expirations": expirations,
                    "count": len(expirations)
                }

            except Exception as e:
                error_msg = str(e)
                # レート制限エラーまたはJSON parse エラー（レート制限の副作用）
                if "429" in error_msg or "Too Many Requests" in error_msg or "Expecting value" in error_msg:
                    if attempt < max_retries - 1:
                        logger.warning(f"Rate limited or parse error, retrying in {retry_delay} seconds... (attempt {attempt + 1}/{max_retries})")
                        time.sleep(retry_delay)
                        retry_delay *= 2  # 指数バックオフ
                        continue
                    else:
                        raise HTTPException(
                            status_code=429,
                            detail="Yahoo Finance APIのレート制限に達しました。しばらく待ってから再度お試しください。"
                        )
                # HTTPExceptionの場合はそのまま再スロー
                elif isinstance(e, HTTPException):
                    raise
                # その他のエラー
                else:
                    logger.error(f"Error fetching expirations for {ticker}: {e}")
                    raise HTTPException(
                        status_code=500,
                        detail=f"銘柄 {ticker} のオプションデータ取得に失敗しました: {str(e)}"
                    )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_available_expirations: {e}")
        raise HTTPException(
            status_code=429,
            detail="Yahoo Finance APIのレート制限に達しました。しばらく待ってから再度お試しください。"
        )


@router.get("/{ticker}/put-call-ratio", response_model=PutCallRatio)
async def get_put_call_ratio(
    ticker: str = Path(..., description="ティッカーシンボル"),
    expiration: Optional[str] = Query(None, description="満期日 (YYYY-MM-DD)"),
    risk_free_rate: float = Query(0.04478, description="無リスク金利"),
    volatility_period: int = Query(20, ge=5, le=100, description="ボラティリティ計算期間（日）"),
    binomial_steps: int = Query(100, ge=10, le=500, description="二項ツリーのステップ数")
):
    """
    プットコールレシオを計算し、市場センチメントを分析

    - **ticker**: ティッカーシンボル（例: AAPL）
    - **expiration**: 満期日（オプション、YYYY-MM-DD形式）
    - **risk_free_rate**: 無リスク金利
    - **volatility_period**: ボラティリティ計算期間
    - **binomial_steps**: 二項ツリーのステップ数

    **レシオの解釈:**
    - PCR < 0.7: 強気（Bullish） - コールの需要がプットより高い
    - 0.7 <= PCR <= 1.0: 中立（Neutral）
    - PCR > 1.0: 弱気（Bearish） - プットの需要がコールより高い

    **センチメント強度:**
    - weak: 弱い傾向
    - moderate: 中程度の傾向
    - strong: 強い傾向
    """
    try:
        ticker = ticker.upper()

        # オプションチェーンを取得
        option_chain = await OptionCalculatorService.get_option_chain(
            ticker=ticker,
            expiration=expiration,
            risk_free_rate=risk_free_rate,
            volatility_period=volatility_period,
            binomial_steps=binomial_steps
        )

        if not option_chain:
            raise HTTPException(
                status_code=429,
                detail="Yahoo Finance APIのレート制限に達しました。しばらく待ってから再度お試しください。"
            )

        # プットコールレシオを計算
        put_call_ratio = OptionCalculatorService.calculate_put_call_ratio(option_chain)

        return put_call_ratio

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_put_call_ratio: {e}")
        raise HTTPException(status_code=500, detail=str(e))
