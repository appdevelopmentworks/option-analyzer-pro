"""
銘柄リスト取得サービス
Wikipedia、NASDAQ等から銘柄リストを取得
"""
import requests
from bs4 import BeautifulSoup
import pandas as pd
from typing import List, Optional
from app.models.ticker import Ticker
import logging

logger = logging.getLogger(__name__)


class TickerLoaderService:
    """銘柄リスト取得サービスクラス"""

    @staticmethod
    async def get_sp500_tickers() -> List[Ticker]:
        """
        S&P 500銘柄リストを取得

        Returns:
            List[Ticker]: S&P 500銘柄のリスト
        """
        try:
            url = "https://en.wikipedia.org/wiki/List_of_S%26P_500_companies"
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            response = requests.get(url, headers=headers, timeout=10)
            response.raise_for_status()

            soup = BeautifulSoup(response.text, 'html.parser')
            table = soup.find('table', {'id': 'constituents'})

            if not table:
                logger.error("S&P 500 table not found")
                return []

            df = pd.read_html(str(table))[0]

            tickers = []
            for _, row in df.iterrows():
                ticker = Ticker(
                    ticker=str(row['Symbol']).replace('.', '-'),
                    name=str(row['Security']),
                    sector=str(row.get('GICS Sector', '')),
                    industry=str(row.get('GICS Sub-Industry', '')),
                    list="S&P 500"
                )
                tickers.append(ticker)

            logger.info(f"Loaded {len(tickers)} S&P 500 tickers")
            return tickers

        except Exception as e:
            logger.error(f"Error loading S&P 500 tickers: {e}")
            return []

    @staticmethod
    async def get_sp400_tickers() -> List[Ticker]:
        """
        S&P 400銘柄リストを取得

        Returns:
            List[Ticker]: S&P 400銘柄のリスト
        """
        try:
            url = "https://en.wikipedia.org/wiki/List_of_S%26P_400_companies"
            headers = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
            response = requests.get(url, headers=headers, timeout=10)
            response.raise_for_status()

            soup = BeautifulSoup(response.text, 'html.parser')
            table = soup.find('table', {'id': 'constituents'})

            if not table:
                logger.error("S&P 400 table not found")
                return []

            df = pd.read_html(str(table))[0]

            tickers = []
            for _, row in df.iterrows():
                ticker = Ticker(
                    ticker=str(row['Symbol']).replace('.', '-'),
                    name=str(row['Security']),
                    sector=str(row.get('GICS Sector', '')),
                    industry=str(row.get('GICS Sub-Industry', '')),
                    list="S&P 400"
                )
                tickers.append(ticker)

            logger.info(f"Loaded {len(tickers)} S&P 400 tickers")
            return tickers

        except Exception as e:
            logger.error(f"Error loading S&P 400 tickers: {e}")
            return []

    @staticmethod
    async def get_nasdaq_tickers() -> List[Ticker]:
        """
        NASDAQ銘柄リストを取得（人気銘柄のリストを返す）

        Returns:
            List[Ticker]: NASDAQ銘柄のリスト
        """
        try:
            # FTPサイトへのアクセスが不安定なため、代わりに人気のNASDAQ銘柄を返す
            nasdaq_tickers = [
                {"ticker": "AAPL", "name": "Apple Inc.", "sector": "Technology"},
                {"ticker": "MSFT", "name": "Microsoft Corporation", "sector": "Technology"},
                {"ticker": "GOOGL", "name": "Alphabet Inc. Class A", "sector": "Technology"},
                {"ticker": "GOOG", "name": "Alphabet Inc. Class C", "sector": "Technology"},
                {"ticker": "AMZN", "name": "Amazon.com Inc.", "sector": "Consumer Cyclical"},
                {"ticker": "NVDA", "name": "NVIDIA Corporation", "sector": "Technology"},
                {"ticker": "META", "name": "Meta Platforms Inc.", "sector": "Technology"},
                {"ticker": "TSLA", "name": "Tesla Inc.", "sector": "Consumer Cyclical"},
                {"ticker": "AVGO", "name": "Broadcom Inc.", "sector": "Technology"},
                {"ticker": "COST", "name": "Costco Wholesale Corporation", "sector": "Consumer Defensive"},
                {"ticker": "NFLX", "name": "Netflix Inc.", "sector": "Communication Services"},
                {"ticker": "ADBE", "name": "Adobe Inc.", "sector": "Technology"},
                {"ticker": "AMD", "name": "Advanced Micro Devices Inc.", "sector": "Technology"},
                {"ticker": "INTC", "name": "Intel Corporation", "sector": "Technology"},
                {"ticker": "CSCO", "name": "Cisco Systems Inc.", "sector": "Technology"},
                {"ticker": "CMCSA", "name": "Comcast Corporation", "sector": "Communication Services"},
                {"ticker": "PEP", "name": "PepsiCo Inc.", "sector": "Consumer Defensive"},
                {"ticker": "QCOM", "name": "QUALCOMM Incorporated", "sector": "Technology"},
                {"ticker": "TXN", "name": "Texas Instruments Incorporated", "sector": "Technology"},
                {"ticker": "INTU", "name": "Intuit Inc.", "sector": "Technology"},
            ]

            tickers = []
            for t in nasdaq_tickers:
                ticker = Ticker(
                    ticker=t["ticker"],
                    name=t["name"],
                    sector=t.get("sector", ""),
                    industry="",
                    list="NASDAQ"
                )
                tickers.append(ticker)

            logger.info(f"Loaded {len(tickers)} NASDAQ tickers")
            return tickers

        except Exception as e:
            logger.error(f"Error loading NASDAQ tickers: {e}")
            return []

    @staticmethod
    async def get_popular_tickers() -> List[Ticker]:
        """
        人気銘柄リストを取得

        Returns:
            List[Ticker]: 人気銘柄のリスト
        """
        popular = [
            {"ticker": "AAPL", "name": "Apple Inc.", "sector": "Technology", "industry": "Consumer Electronics"},
            {"ticker": "MSFT", "name": "Microsoft Corporation", "sector": "Technology", "industry": "Software"},
            {"ticker": "GOOGL", "name": "Alphabet Inc.", "sector": "Technology", "industry": "Internet"},
            {"ticker": "AMZN", "name": "Amazon.com Inc.", "sector": "Consumer Cyclical", "industry": "Internet Retail"},
            {"ticker": "NVDA", "name": "NVIDIA Corporation", "sector": "Technology", "industry": "Semiconductors"},
            {"ticker": "TSLA", "name": "Tesla Inc.", "sector": "Consumer Cyclical", "industry": "Auto Manufacturers"},
            {"ticker": "META", "name": "Meta Platforms Inc.", "sector": "Technology", "industry": "Internet"},
            {"ticker": "BRK-B", "name": "Berkshire Hathaway Inc.", "sector": "Financial", "industry": "Insurance"},
            {"ticker": "JPM", "name": "JPMorgan Chase & Co.", "sector": "Financial", "industry": "Banks"},
            {"ticker": "V", "name": "Visa Inc.", "sector": "Financial", "industry": "Credit Services"},
        ]

        tickers = [Ticker(**t, list="Popular") for t in popular]
        logger.info(f"Loaded {len(tickers)} popular tickers")
        return tickers

    @staticmethod
    async def get_tickers_by_source(source: str) -> List[Ticker]:
        """
        指定されたソースから銘柄リストを取得

        Args:
            source: データソース (sp500, sp400, nasdaq, popular)

        Returns:
            List[Ticker]: 銘柄のリスト
        """
        source_map = {
            "sp500": TickerLoaderService.get_sp500_tickers,
            "sp400": TickerLoaderService.get_sp400_tickers,
            "nasdaq": TickerLoaderService.get_nasdaq_tickers,
            "popular": TickerLoaderService.get_popular_tickers,
        }

        loader = source_map.get(source.lower())
        if not loader:
            logger.error(f"Unknown source: {source}")
            return []

        return await loader()

    @staticmethod
    def search_tickers(
        tickers: List[Ticker],
        query: str,
        sector: Optional[str] = None
    ) -> List[Ticker]:
        """
        銘柄を検索

        Args:
            tickers: 検索対象の銘柄リスト
            query: 検索クエリ
            sector: セクターフィルター

        Returns:
            List[Ticker]: 検索結果の銘柄リスト
        """
        query = query.lower()

        # クエリによるフィルタリング
        filtered = [
            t for t in tickers
            if query in t.ticker.lower() or query in t.name.lower()
        ]

        # セクターによるフィルタリング
        if sector:
            filtered = [t for t in filtered if t.sector == sector]

        logger.info(f"Search found {len(filtered)} tickers for query '{query}'")
        return filtered
