"""
データエクスポートAPIエンドポイント
"""
from fastapi import APIRouter, HTTPException, Query, Path
from fastapi.responses import StreamingResponse
from typing import Optional
import csv
import io
from app.services.option_calculator import OptionCalculatorService
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/{ticker}/csv")
async def export_option_chain_csv(
    ticker: str = Path(..., description="ティッカーシンボル"),
    expiration: Optional[str] = Query(None, description="満期日 (YYYY-MM-DD)"),
    option_type: str = Query("both", description="オプションタイプ (call/put/both)"),
    risk_free_rate: float = Query(0.04478, description="無リスク金利"),
    volatility_period: int = Query(20, ge=5, le=100, description="ボラティリティ計算期間（日）"),
    binomial_steps: int = Query(100, ge=10, le=500, description="二項ツリーのステップ数")
):
    """
    オプションチェーンデータをCSV形式でエクスポート

    - **ticker**: ティッカーシンボル（例: AAPL）
    - **expiration**: 満期日（オプション、YYYY-MM-DD形式）
    - **option_type**: エクスポートするオプションタイプ (call/put/both)
    - **risk_free_rate**: 無リスク金利
    - **volatility_period**: ボラティリティ計算期間
    - **binomial_steps**: 二項ツリーのステップ数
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
                status_code=404,
                detail=f"オプションデータが見つかりませんでした: {ticker}"
            )

        # CSVデータを生成
        output = io.StringIO()
        writer = csv.writer(output)

        # ヘッダー情報
        writer.writerow([f"# {ticker} オプションチェーン"])
        writer.writerow([f"# 満期日: {option_chain.expiration}"])
        writer.writerow([f"# 原資産価格: ${option_chain.underlying_price:.2f}"])
        writer.writerow([f"# 満期まで: {option_chain.days_to_expiration}日"])
        writer.writerow([f"# ヒストリカルボラティリティ: {option_chain.historical_volatility * 100:.2f}%"])
        writer.writerow([f"# 配当利回り: {option_chain.dividend_yield * 100:.2f}%"])
        writer.writerow([])

        # カラムヘッダー
        header = [
            "オプションタイプ",
            "行使価格",
            "市場価格",
            "理論価格",
            "差額",
            "理論比率(%)",
            "ITM",
            "出来高",
            "建玉",
            "IV(%)",
            "Delta",
            "Gamma",
            "Theta",
            "Vega",
            "Rho"
        ]
        writer.writerow(header)

        # コールオプションデータ
        if option_type in ["call", "both"] and option_chain.calls:
            for option in option_chain.calls:
                row = [
                    "Call",
                    option.strike,
                    f"{option.last_price:.2f}",
                    f"{option.theoretical_price:.2f}" if option.theoretical_price else "",
                    f"{option.price_difference:.2f}" if option.price_difference else "",
                    f"{option.theoretical_ratio:.1f}" if option.theoretical_ratio else "",
                    "Yes" if option.in_the_money else "No",
                    option.volume,
                    option.open_interest,
                    f"{option.implied_volatility * 100:.1f}",
                    f"{option.greeks.delta:.4f}" if option.greeks else "",
                    f"{option.greeks.gamma:.4f}" if option.greeks else "",
                    f"{option.greeks.theta:.4f}" if option.greeks else "",
                    f"{option.greeks.vega:.4f}" if option.greeks else "",
                    f"{option.greeks.rho:.4f}" if option.greeks else "",
                ]
                writer.writerow(row)

        # プットオプションデータ
        if option_type in ["put", "both"] and option_chain.puts:
            for option in option_chain.puts:
                row = [
                    "Put",
                    option.strike,
                    f"{option.last_price:.2f}",
                    f"{option.theoretical_price:.2f}" if option.theoretical_price else "",
                    f"{option.price_difference:.2f}" if option.price_difference else "",
                    f"{option.theoretical_ratio:.1f}" if option.theoretical_ratio else "",
                    "Yes" if option.in_the_money else "No",
                    option.volume,
                    option.open_interest,
                    f"{option.implied_volatility * 100:.1f}",
                    f"{option.greeks.delta:.4f}" if option.greeks else "",
                    f"{option.greeks.gamma:.4f}" if option.greeks else "",
                    f"{option.greeks.theta:.4f}" if option.greeks else "",
                    f"{option.greeks.vega:.4f}" if option.greeks else "",
                    f"{option.greeks.rho:.4f}" if option.greeks else "",
                ]
                writer.writerow(row)

        # ファイル名を生成
        filename = f"{ticker}_{option_chain.expiration}_{option_type}.csv"

        # レスポンスを返す
        output.seek(0)
        return StreamingResponse(
            iter([output.getvalue()]),
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in export_option_chain_csv: {e}")
        raise HTTPException(status_code=500, detail=str(e))
