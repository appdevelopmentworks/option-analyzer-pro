"""
オプション理論価格計算サービス
Black-Scholesモデルと二項ツリーモデルを実装
"""
import numpy as np
from scipy.stats import norm
import yfinance as yf
from datetime import datetime, timedelta
from typing import Optional, Dict, List, Tuple
from app.models.option import OptionData, OptionChain, CalculateResponse, PutCallRatio
from app.services.cache_service import CacheService
import logging

logger = logging.getLogger(__name__)


class OptionCalculatorService:
    """オプション理論価格計算サービスクラス"""

    @staticmethod
    def black_scholes(
        S: float,
        K: float,
        T: float,
        r: float,
        sigma: float,
        q: float = 0.0,
        option_type: str = "call"
    ) -> float:
        """
        Black-Scholesモデルでオプション価格を計算（ヨーロピアンオプション）

        Args:
            S: 原資産価格
            K: 行使価格
            T: 満期までの時間（年）
            r: 無リスク金利
            sigma: ボラティリティ
            q: 配当利回り
            option_type: オプションタイプ ("call" or "put")

        Returns:
            float: オプション理論価格
        """
        if T <= 0:
            # 満期時の価値
            if option_type == "call":
                return max(S - K, 0)
            else:
                return max(K - S, 0)

        d1 = (np.log(S / K) + (r - q + 0.5 * sigma ** 2) * T) / (sigma * np.sqrt(T))
        d2 = d1 - sigma * np.sqrt(T)

        if option_type == "call":
            price = S * np.exp(-q * T) * norm.cdf(d1) - K * np.exp(-r * T) * norm.cdf(d2)
        else:  # put
            price = K * np.exp(-r * T) * norm.cdf(-d2) - S * np.exp(-q * T) * norm.cdf(-d1)

        return float(price)

    @staticmethod
    def binomial_tree(
        S: float,
        K: float,
        T: float,
        r: float,
        sigma: float,
        q: float = 0.0,
        option_type: str = "call",
        n: int = 100
    ) -> float:
        """
        二項ツリーモデルでオプション価格を計算（アメリカンオプション）

        Args:
            S: 原資産価格
            K: 行使価格
            T: 満期までの時間（年）
            r: 無リスク金利
            sigma: ボラティリティ
            q: 配当利回り
            option_type: オプションタイプ ("call" or "put")
            n: ツリーのステップ数

        Returns:
            float: オプション理論価格
        """
        if T <= 0:
            if option_type == "call":
                return max(S - K, 0)
            else:
                return max(K - S, 0)

        dt = T / n
        u = np.exp(sigma * np.sqrt(dt))
        d = 1 / u
        p = (np.exp((r - q) * dt) - d) / (u - d)

        # 株価ツリーの構築
        stock_tree = np.zeros((n + 1, n + 1))
        for i in range(n + 1):
            for j in range(i + 1):
                stock_tree[j, i] = S * (u ** (i - j)) * (d ** j)

        # オプション価値ツリーの構築（後ろから計算）
        option_tree = np.zeros((n + 1, n + 1))

        # 満期時の価値
        if option_type == "call":
            option_tree[:, n] = np.maximum(stock_tree[:, n] - K, 0)
        else:  # put
            option_tree[:, n] = np.maximum(K - stock_tree[:, n], 0)

        # バックワードインダクション
        for i in range(n - 1, -1, -1):
            for j in range(i + 1):
                # ヨーロピアン価値
                european_value = np.exp(-r * dt) * (
                    p * option_tree[j, i + 1] + (1 - p) * option_tree[j + 1, i + 1]
                )

                # アメリカンオプションの早期行使価値
                if option_type == "call":
                    exercise_value = max(stock_tree[j, i] - K, 0)
                else:  # put
                    exercise_value = max(K - stock_tree[j, i], 0)

                # アメリカンオプションは早期行使も考慮
                option_tree[j, i] = max(european_value, exercise_value)

        return float(option_tree[0, 0])

    @staticmethod
    def calculate_greeks(
        S: float,
        K: float,
        T: float,
        r: float,
        sigma: float,
        q: float = 0.0,
        option_type: str = "call"
    ) -> Dict[str, float]:
        """
        オプションのグリークスを計算

        Args:
            S: 原資産価格
            K: 行使価格
            T: 満期までの時間（年）
            r: 無リスク金利
            sigma: ボラティリティ
            q: 配当利回り
            option_type: オプションタイプ

        Returns:
            Dict[str, float]: グリークス（delta, gamma, theta, vega, rho）
        """
        if T <= 0:
            return {
                "delta": 0.0,
                "gamma": 0.0,
                "theta": 0.0,
                "vega": 0.0,
                "rho": 0.0
            }

        d1 = (np.log(S / K) + (r - q + 0.5 * sigma ** 2) * T) / (sigma * np.sqrt(T))
        d2 = d1 - sigma * np.sqrt(T)

        # Delta
        if option_type == "call":
            delta = np.exp(-q * T) * norm.cdf(d1)
        else:  # put
            delta = -np.exp(-q * T) * norm.cdf(-d1)

        # Gamma (同じ for call and put)
        gamma = np.exp(-q * T) * norm.pdf(d1) / (S * sigma * np.sqrt(T))

        # Theta
        term1 = -(S * sigma * np.exp(-q * T) * norm.pdf(d1)) / (2 * np.sqrt(T))
        if option_type == "call":
            term2 = q * S * np.exp(-q * T) * norm.cdf(d1)
            term3 = -r * K * np.exp(-r * T) * norm.cdf(d2)
        else:  # put
            term2 = -q * S * np.exp(-q * T) * norm.cdf(-d1)
            term3 = r * K * np.exp(-r * T) * norm.cdf(-d2)
        theta = (term1 + term2 + term3) / 365  # 1日あたりに変換

        # Vega (同じ for call and put)
        vega = S * np.exp(-q * T) * norm.pdf(d1) * np.sqrt(T) / 100  # 1%あたりに変換

        # Rho
        if option_type == "call":
            rho = K * T * np.exp(-r * T) * norm.cdf(d2) / 100  # 1%あたりに変換
        else:  # put
            rho = -K * T * np.exp(-r * T) * norm.cdf(-d2) / 100  # 1%あたりに変換

        return {
            "delta": float(delta),
            "gamma": float(gamma),
            "theta": float(theta),
            "vega": float(vega),
            "rho": float(rho)
        }

    @staticmethod
    def calculate_historical_volatility(
        ticker: str,
        period: int = 20,
        days: int = 35
    ) -> float:
        """
        ヒストリカルボラティリティを計算（キャッシュ対応）

        Args:
            ticker: ティッカーシンボル
            period: 計算期間（日）
            days: 取得する履歴日数

        Returns:
            float: ヒストリカルボラティリティ（年率）
        """
        # キャッシュをチェック
        cache_params = {"ticker": ticker, "period": period, "days": days}
        cached_volatility = CacheService.get("volatility", cache_params)

        if cached_volatility is not None:
            return cached_volatility

        try:
            stock = yf.Ticker(ticker)
            hist = stock.history(period=f"{days}d")

            if len(hist) < period:
                logger.warning(f"Insufficient data for {ticker}")
                return 0.25  # デフォルト値

            # 日次リターンを計算
            returns = np.log(hist['Close'] / hist['Close'].shift(1))

            # ローリング標準偏差を計算
            volatility = returns.rolling(window=period).std()

            # 年率に変換（252営業日を仮定）
            annual_volatility = volatility.iloc[-1] * np.sqrt(252)

            result = float(annual_volatility)

            # キャッシュに保存（10分間）
            CacheService.set("volatility", cache_params, result, CacheService.VOLATILITY_TTL)

            return result

        except Exception as e:
            logger.error(f"Error calculating volatility for {ticker}: {e}")
            return 0.25  # デフォルト値

    @staticmethod
    async def get_option_chain(
        ticker: str,
        expiration: Optional[str] = None,
        risk_free_rate: float = 0.04478,
        volatility_period: int = 20,
        binomial_steps: int = 100
    ) -> Optional[OptionChain]:
        """
        オプションチェーンを取得し、理論価格を計算（キャッシュ対応）

        Args:
            ticker: ティッカーシンボル
            expiration: 満期日 (YYYY-MM-DD形式)
            risk_free_rate: 無リスク金利
            volatility_period: ボラティリティ計算期間
            binomial_steps: 二項ツリーのステップ数

        Returns:
            Optional[OptionChain]: オプションチェーン
        """
        # キャッシュをチェック
        cache_params = {
            "ticker": ticker,
            "expiration": expiration,
            "risk_free_rate": risk_free_rate,
            "volatility_period": volatility_period,
            "binomial_steps": binomial_steps
        }
        cached_chain = CacheService.get("option_chain", cache_params)

        if cached_chain is not None:
            return cached_chain

        try:
            import time

            # リトライロジック
            max_retries = 3
            retry_delay = 2

            for attempt in range(max_retries):
                try:
                    # レート制限を避けるため、各リクエスト前に小さな遅延を追加
                    if attempt > 0:
                        time.sleep(retry_delay)
                    else:
                        time.sleep(0.5)  # 初回でも0.5秒待つ

                    stock = yf.Ticker(ticker)
                    info = stock.info
                    break
                except Exception as e:
                    error_msg = str(e)
                    if "429" in error_msg or "Too Many Requests" in error_msg or "Expecting value" in error_msg:
                        if attempt < max_retries - 1:
                            logger.warning(f"Rate limited, retrying in {retry_delay} seconds... (attempt {attempt + 1}/{max_retries})")
                            time.sleep(retry_delay)
                            retry_delay *= 2
                            continue
                        else:
                            logger.error(f"Rate limit exceeded after {max_retries} attempts for {ticker}")
                            return None
                    else:
                        raise

            # 原資産価格を取得
            underlying_price = info.get('currentPrice') or info.get('regularMarketPrice')
            if not underlying_price:
                logger.error(f"Could not get price for {ticker}")
                return None

            # 配当利回りを取得
            dividend_yield = info.get('dividendYield', 0.0) or 0.0

            # ヒストリカルボラティリティを計算
            hist_vol = OptionCalculatorService.calculate_historical_volatility(
                ticker, volatility_period
            )

            # 利用可能な満期日を取得
            available_expirations = list(stock.options)

            if not available_expirations:
                logger.error(f"No options available for {ticker}")
                return None

            # 満期日が指定されていない場合は最初の満期日を使用
            if not expiration:
                expiration = available_expirations[0]

            # 満期までの日数を計算
            exp_date = datetime.strptime(expiration, '%Y-%m-%d')
            days_to_exp = (exp_date - datetime.now()).days
            time_to_exp = days_to_exp / 365.0

            # オプションデータを取得
            opt_chain = stock.option_chain(expiration)

            # コールオプションを処理
            calls = []
            for _, row in opt_chain.calls.iterrows():
                strike = float(row['strike'])

                # 理論価格を計算（アメリカンオプション）
                theoretical_price = OptionCalculatorService.binomial_tree(
                    S=underlying_price,
                    K=strike,
                    T=time_to_exp,
                    r=risk_free_rate,
                    sigma=hist_vol,
                    q=dividend_yield,
                    option_type="call",
                    n=binomial_steps
                )

                last_price = float(row.get('lastPrice', 0))
                price_diff = last_price - theoretical_price if last_price > 0 else 0
                theo_ratio = (theoretical_price / last_price * 100) if last_price > 0 else 0

                # グリークスを計算
                greeks = OptionCalculatorService.calculate_greeks(
                    S=underlying_price,
                    K=strike,
                    T=time_to_exp,
                    r=risk_free_rate,
                    sigma=hist_vol,
                    q=dividend_yield,
                    option_type="call"
                )

                # NaNをデフォルト値に変換
                volume_value = row.get('volume', 0)
                open_interest_value = row.get('openInterest', 0)

                # NaNチェック
                if np.isnan(volume_value) or volume_value is None:
                    volume_value = 0
                if np.isnan(open_interest_value) or open_interest_value is None:
                    open_interest_value = 0

                option_data = OptionData(
                    strike=strike,
                    last_price=last_price,
                    bid=float(row.get('bid', 0)),
                    ask=float(row.get('ask', 0)),
                    volume=int(volume_value),
                    open_interest=int(open_interest_value),
                    implied_volatility=float(row.get('impliedVolatility', 0)),
                    in_the_money=bool(row.get('inTheMoney', False)),
                    theoretical_price=round(theoretical_price, 2),
                    price_difference=round(price_diff, 2),
                    theoretical_ratio=round(theo_ratio, 2),
                    greeks={
                        "delta": round(greeks["delta"], 4),
                        "gamma": round(greeks["gamma"], 4),
                        "theta": round(greeks["theta"], 4),
                        "vega": round(greeks["vega"], 4),
                        "rho": round(greeks["rho"], 4)
                    }
                )
                calls.append(option_data)

            # プットオプションを処理
            puts = []
            for _, row in opt_chain.puts.iterrows():
                strike = float(row['strike'])

                theoretical_price = OptionCalculatorService.binomial_tree(
                    S=underlying_price,
                    K=strike,
                    T=time_to_exp,
                    r=risk_free_rate,
                    sigma=hist_vol,
                    q=dividend_yield,
                    option_type="put",
                    n=binomial_steps
                )

                last_price = float(row.get('lastPrice', 0))
                price_diff = last_price - theoretical_price if last_price > 0 else 0
                theo_ratio = (theoretical_price / last_price * 100) if last_price > 0 else 0

                # グリークスを計算
                greeks = OptionCalculatorService.calculate_greeks(
                    S=underlying_price,
                    K=strike,
                    T=time_to_exp,
                    r=risk_free_rate,
                    sigma=hist_vol,
                    q=dividend_yield,
                    option_type="put"
                )

                # NaNをデフォルト値に変換
                volume_value = row.get('volume', 0)
                open_interest_value = row.get('openInterest', 0)

                # NaNチェック
                if np.isnan(volume_value) or volume_value is None:
                    volume_value = 0
                if np.isnan(open_interest_value) or open_interest_value is None:
                    open_interest_value = 0

                option_data = OptionData(
                    strike=strike,
                    last_price=last_price,
                    bid=float(row.get('bid', 0)),
                    ask=float(row.get('ask', 0)),
                    volume=int(volume_value),
                    open_interest=int(open_interest_value),
                    implied_volatility=float(row.get('impliedVolatility', 0)),
                    in_the_money=bool(row.get('inTheMoney', False)),
                    theoretical_price=round(theoretical_price, 2),
                    price_difference=round(price_diff, 2),
                    theoretical_ratio=round(theo_ratio, 2),
                    greeks={
                        "delta": round(greeks["delta"], 4),
                        "gamma": round(greeks["gamma"], 4),
                        "theta": round(greeks["theta"], 4),
                        "vega": round(greeks["vega"], 4),
                        "rho": round(greeks["rho"], 4)
                    }
                )
                puts.append(option_data)

            option_chain = OptionChain(
                ticker=ticker,
                underlying_price=round(underlying_price, 2),
                expiration=expiration,
                days_to_expiration=days_to_exp,
                dividend_yield=round(dividend_yield, 4),
                historical_volatility=round(hist_vol, 4),
                available_expirations=available_expirations,
                calls=calls,
                puts=puts
            )

            # キャッシュに保存（3分間）
            CacheService.set("option_chain", cache_params, option_chain, CacheService.OPTION_CHAIN_TTL)

            logger.info(f"Successfully loaded option chain for {ticker}")
            return option_chain

        except Exception as e:
            error_msg = str(e)
            # レート制限やJSON parseエラーの場合
            if "429" in error_msg or "Too Many Requests" in error_msg or "Expecting value" in error_msg:
                logger.warning(f"Rate limited or parse error for {ticker}: {e}")
            else:
                logger.error(f"Error loading option chain for {ticker}: {e}")
            return None

    @staticmethod
    def calculate_put_call_ratio(option_chain: OptionChain) -> PutCallRatio:
        """
        プットコールレシオを計算し、市場センチメントを分析

        Args:
            option_chain: オプションチェーン

        Returns:
            PutCallRatio: プットコールレシオ分析結果
        """
        # プットとコールの出来高・建玉を集計
        put_volume = sum(opt.volume for opt in option_chain.puts)
        call_volume = sum(opt.volume for opt in option_chain.calls)
        put_open_interest = sum(opt.open_interest for opt in option_chain.puts)
        call_open_interest = sum(opt.open_interest for opt in option_chain.calls)

        # レシオを計算（ゼロ除算を防ぐ）
        volume_ratio = put_volume / call_volume if call_volume > 0 else 0.0
        open_interest_ratio = put_open_interest / call_open_interest if call_open_interest > 0 else 0.0

        # ATM（At-The-Money）オプションを特定
        underlying = option_chain.underlying_price
        atm_threshold = underlying * 0.05  # 原資産価格の±5%をATMとみなす

        atm_puts = [
            opt for opt in option_chain.puts
            if abs(opt.strike - underlying) <= atm_threshold
        ]
        atm_calls = [
            opt for opt in option_chain.calls
            if abs(opt.strike - underlying) <= atm_threshold
        ]

        atm_put_volume = sum(opt.volume for opt in atm_puts)
        atm_call_volume = sum(opt.volume for opt in atm_calls)
        atm_volume_ratio = atm_put_volume / atm_call_volume if atm_call_volume > 0 else None

        # センチメント分析
        # 一般的な解釈:
        # - PCR < 0.7: 強気（Bullish）
        # - 0.7 <= PCR <= 1.0: 中立（Neutral）
        # - PCR > 1.0: 弱気（Bearish）

        # 出来高ベースのレシオを優先的に使用
        primary_ratio = volume_ratio

        if primary_ratio < 0.5:
            sentiment = "bullish"
            sentiment_strength = "strong"
        elif primary_ratio < 0.7:
            sentiment = "bullish"
            sentiment_strength = "moderate"
        elif primary_ratio < 0.9:
            sentiment = "neutral"
            sentiment_strength = "weak"
        elif primary_ratio < 1.1:
            sentiment = "neutral"
            sentiment_strength = "moderate"
        elif primary_ratio < 1.5:
            sentiment = "bearish"
            sentiment_strength = "moderate"
        else:
            sentiment = "bearish"
            sentiment_strength = "strong"

        return PutCallRatio(
            ticker=option_chain.ticker,
            expiration=option_chain.expiration,
            put_volume=put_volume,
            call_volume=call_volume,
            volume_ratio=round(volume_ratio, 3),
            put_open_interest=put_open_interest,
            call_open_interest=call_open_interest,
            open_interest_ratio=round(open_interest_ratio, 3),
            sentiment=sentiment,
            sentiment_strength=sentiment_strength,
            total_volume=put_volume + call_volume,
            total_open_interest=put_open_interest + call_open_interest,
            atm_put_volume=atm_put_volume,
            atm_call_volume=atm_call_volume,
            atm_volume_ratio=round(atm_volume_ratio, 3) if atm_volume_ratio is not None else None
        )
