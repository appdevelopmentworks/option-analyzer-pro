"""
ポートフォリオ管理サービス
"""
import json
import os
from typing import List, Optional
from datetime import datetime
import uuid
from app.models.portfolio import Portfolio, Position, PortfolioSummary, AddPositionRequest
from app.services.option_calculator import OptionCalculatorService
import logging

logger = logging.getLogger(__name__)

# データファイルパス
DATA_DIR = os.getenv("DATA_DIR", "./data")
PORTFOLIO_FILE = os.path.join(DATA_DIR, "portfolios.json")


class PortfolioService:
    """ポートフォリオ管理サービスクラス"""

    @staticmethod
    def load_portfolios() -> List[Portfolio]:
        """ポートフォリオをファイルから読み込む"""
        try:
            if not os.path.exists(PORTFOLIO_FILE):
                return []

            with open(PORTFOLIO_FILE, 'r', encoding='utf-8') as f:
                data = json.load(f)
                return [Portfolio(**p) for p in data]
        except Exception as e:
            logger.error(f"Error loading portfolios: {e}")
            return []

    @staticmethod
    def save_portfolios(portfolios: List[Portfolio]):
        """ポートフォリオをファイルに保存"""
        try:
            os.makedirs(DATA_DIR, exist_ok=True)

            with open(PORTFOLIO_FILE, 'w', encoding='utf-8') as f:
                json.dump([p.model_dump() for p in portfolios], f, indent=2, ensure_ascii=False)
        except Exception as e:
            logger.error(f"Error saving portfolios: {e}")
            raise

    @staticmethod
    def get_all_portfolios() -> List[Portfolio]:
        """すべてのポートフォリオを取得"""
        return PortfolioService.load_portfolios()

    @staticmethod
    def get_portfolio_by_id(portfolio_id: str) -> Optional[Portfolio]:
        """IDでポートフォリオを取得"""
        portfolios = PortfolioService.load_portfolios()
        for portfolio in portfolios:
            if portfolio.id == portfolio_id:
                return portfolio
        return None

    @staticmethod
    def create_portfolio(name: str, description: Optional[str] = None) -> Portfolio:
        """新しいポートフォリオを作成"""
        portfolios = PortfolioService.load_portfolios()

        portfolio = Portfolio(
            id=f"port_{uuid.uuid4().hex[:8]}",
            name=name,
            description=description,
            positions=[],
            created_at=datetime.now().isoformat(),
            updated_at=datetime.now().isoformat()
        )

        portfolios.append(portfolio)
        PortfolioService.save_portfolios(portfolios)

        return portfolio

    @staticmethod
    def delete_portfolio(portfolio_id: str) -> bool:
        """ポートフォリオを削除"""
        portfolios = PortfolioService.load_portfolios()
        portfolios = [p for p in portfolios if p.id != portfolio_id]
        PortfolioService.save_portfolios(portfolios)
        return True

    @staticmethod
    async def add_position(portfolio_id: str, position_request: AddPositionRequest) -> Portfolio:
        """ポジションを追加"""
        portfolios = PortfolioService.load_portfolios()

        portfolio = None
        for p in portfolios:
            if p.id == portfolio_id:
                portfolio = p
                break

        if not portfolio:
            raise ValueError(f"Portfolio not found: {portfolio_id}")

        # 新しいポジションを作成
        position = Position(
            id=f"pos_{uuid.uuid4().hex[:8]}",
            ticker=position_request.ticker.upper(),
            option_type=position_request.option_type,
            strike=position_request.strike,
            expiration=position_request.expiration,
            quantity=position_request.quantity,
            entry_price=position_request.entry_price,
            added_at=datetime.now().isoformat()
        )

        portfolio.positions.append(position)
        portfolio.updated_at = datetime.now().isoformat()

        # ポートフォリオを更新
        await PortfolioService.update_portfolio_prices(portfolio)

        PortfolioService.save_portfolios(portfolios)

        return portfolio

    @staticmethod
    def remove_position(portfolio_id: str, position_id: str) -> Portfolio:
        """ポジションを削除"""
        portfolios = PortfolioService.load_portfolios()

        portfolio = None
        for p in portfolios:
            if p.id == portfolio_id:
                portfolio = p
                break

        if not portfolio:
            raise ValueError(f"Portfolio not found: {portfolio_id}")

        portfolio.positions = [pos for pos in portfolio.positions if pos.id != position_id]
        portfolio.updated_at = datetime.now().isoformat()

        PortfolioService.save_portfolios(portfolios)

        return portfolio

    @staticmethod
    async def update_portfolio_prices(portfolio: Portfolio) -> Portfolio:
        """ポートフォリオの価格とGreeksを更新"""
        for position in portfolio.positions:
            try:
                # オプションチェーンを取得
                option_chain = await OptionCalculatorService.get_option_chain(
                    ticker=position.ticker,
                    expiration=position.expiration
                )

                if not option_chain:
                    continue

                # 該当するオプションを探す
                options = option_chain.calls if position.option_type == 'call' else option_chain.puts
                matching_option = None

                for opt in options:
                    if opt.strike == position.strike:
                        matching_option = opt
                        break

                if matching_option:
                    position.current_price = matching_option.last_price

                    # 含み損益を計算
                    position.unrealized_pnl = (position.current_price - position.entry_price) * position.quantity * 100

                    # Greeksを更新
                    if matching_option.greeks:
                        position.delta = matching_option.greeks.delta * position.quantity * 100
                        position.gamma = matching_option.greeks.gamma * position.quantity * 100
                        position.theta = matching_option.greeks.theta * position.quantity * 100
                        position.vega = matching_option.greeks.vega * position.quantity * 100
                        position.rho = matching_option.greeks.rho * position.quantity * 100

            except Exception as e:
                logger.error(f"Error updating position {position.id}: {e}")
                continue

        # サマリーを計算
        portfolio.summary = PortfolioService.calculate_summary(portfolio)

        return portfolio

    @staticmethod
    def calculate_summary(portfolio: Portfolio) -> PortfolioSummary:
        """ポートフォリオのサマリーを計算"""
        total_cost = sum(pos.entry_price * abs(pos.quantity) * 100 for pos in portfolio.positions)
        total_value = sum((pos.current_price or pos.entry_price) * abs(pos.quantity) * 100 for pos in portfolio.positions)
        total_pnl = sum(pos.unrealized_pnl or 0 for pos in portfolio.positions)

        total_delta = sum(pos.delta or 0 for pos in portfolio.positions)
        total_gamma = sum(pos.gamma or 0 for pos in portfolio.positions)
        total_theta = sum(pos.theta or 0 for pos in portfolio.positions)
        total_vega = sum(pos.vega or 0 for pos in portfolio.positions)
        total_rho = sum(pos.rho or 0 for pos in portfolio.positions)

        total_pnl_percent = (total_pnl / total_cost * 100) if total_cost > 0 else 0

        return PortfolioSummary(
            total_value=total_value,
            total_cost=total_cost,
            total_pnl=total_pnl,
            total_pnl_percent=total_pnl_percent,
            total_delta=total_delta,
            total_gamma=total_gamma,
            total_theta=total_theta,
            total_vega=total_vega,
            total_rho=total_rho,
            position_count=len(portfolio.positions)
        )
