# 技術仕様書

## 🔧 技術スタック詳細

### フロントエンド

#### コアテクノロジー
- **Next.js**: 15.0.3
- **React**: 19.0.0
- **TypeScript**: 5.3.3
- **Node.js**: 20.x以上

#### UIライブラリ
- **Tailwind CSS**: 3.4.1
- **shadcn/ui**: 最新版
- **Radix UI**: コンポーネント基盤
- **Lucide React**: アイコンライブラリ

#### データ可視化
- **Recharts**: 2.10.0 - チャート描画
- **D3.js**: 必要に応じて追加

#### 状態管理・データフェッチング
- **TanStack Query** (React Query): 5.x - サーバー状態管理
- **Zustand**: クライアント状態管理（必要に応じて）
- **React Context**: グローバル設定

#### フォーム管理
- **React Hook Form**: 7.49.0
- **Zod**: スキーマバリデーション

#### HTTP通信
- **Axios**: 1.6.2

#### ユーティリティ
- **date-fns**: 日付操作
- **lodash**: 汎用ユーティリティ
- **clsx**: クラス名管理

---

### バックエンド

#### コアテクノロジー
- **FastAPI**: 0.104.1
- **Python**: 3.11.x
- **Uvicorn**: ASGIサーバー

#### データ取得・計算
- **yfinance**: 0.2.36 - 株価・オプションデータ取得
- **NumPy**: 1.24.3 - 数値計算
- **SciPy**: 1.11.4 - 統計・最適化
- **pandas**: 2.1.4 - データ処理

#### スクレイピング
- **requests**: 2.31.0
- **beautifulsoup4**: 4.12.3
- **lxml**: 5.1.0

#### バリデーション
- **Pydantic**: 2.5.0

#### CORS・ミドルウェア
- **fastapi-cors-middleware**: 標準ミドルウェア使用

#### キャッシュ
- **aiocache**: 0.12.2 - 非同期キャッシュ

---

## 📁 ディレクトリ構造（詳細）

### フロントエンド

```
frontend/
├── app/
│   ├── layout.tsx              # ルートレイアウト
│   ├── page.tsx                # ホームページ
│   ├── globals.css             # グローバルスタイル
│   │
│   ├── analyze/
│   │   ├── page.tsx           # 分析メインページ
│   │   └── [ticker]/
│   │       └── page.tsx       # 銘柄別分析ページ
│   │
│   ├── favorites/
│   │   └── page.tsx           # お気に入りページ
│   │
│   ├── settings/
│   │   └── page.tsx           # 設定ページ
│   │
│   └── api/                    # APIプロキシ（必要に応じて）
│       └── [...path]/
│           └── route.ts
│
├── components/
│   ├── ui/                     # shadcn/uiコンポーネント
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   └── ...
│   │
│   ├── charts/                 # チャートコンポーネント
│   │   ├── OptionScatterChart.tsx
│   │   ├── IVSmileChart.tsx
│   │   ├── PriceComparisonChart.tsx
│   │   └── VolumeChart.tsx
│   │
│   ├── tables/                 # テーブルコンポーネント
│   │   ├── TickerTable.tsx
│   │   ├── OptionTable.tsx
│   │   └── FavoritesTable.tsx
│   │
│   ├── forms/                  # フォームコンポーネント
│   │   ├── TickerSearchForm.tsx
│   │   ├── OptionFilterForm.tsx
│   │   └── SettingsForm.tsx
│   │
│   ├── layout/                 # レイアウトコンポーネント
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   │
│   └── common/                 # 共通コンポーネント
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── EmptyState.tsx
│       └── Pagination.tsx
│
├── lib/
│   ├── api/
│   │   ├── client.ts          # Axiosクライアント設定
│   │   ├── tickers.ts         # 銘柄API
│   │   ├── options.ts         # オプションAPI
│   │   ├── favorites.ts       # お気に入りAPI
│   │   └── settings.ts        # 設定API
│   │
│   ├── utils/
│   │   ├── format.ts          # フォーマット関数
│   │   ├── validation.ts      # バリデーション
│   │   └── calculations.ts    # 計算ユーティリティ
│   │
│   ├── types/
│   │   ├── ticker.ts
│   │   ├── option.ts
│   │   ├── chart.ts
│   │   └── api.ts
│   │
│   └── constants/
│       ├── config.ts          # 設定定数
│       └── routes.ts          # ルート定義
│
├── hooks/
│   ├── useTickerList.ts       # 銘柄リスト取得
│   ├── useOptionData.ts       # オプションデータ取得
│   ├── useFavorites.ts        # お気に入り管理
│   ├── useSettings.ts         # 設定管理
│   └── useLocalStorage.ts     # ローカルストレージ
│
├── contexts/
│   ├── ThemeContext.tsx       # テーマ管理
│   └── SettingsContext.tsx    # 設定管理
│
├── public/
│   ├── images/
│   └── icons/
│
├── .env.local                  # 環境変数
├── .eslintrc.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

### バックエンド

```
backend/
├── app/
│   ├── main.py                 # FastAPIアプリケーション
│   │
│   ├── api/
│   │   └── v1/
│   │       ├── __init__.py
│   │       ├── router.py      # メインルーター
│   │       └── endpoints/
│   │           ├── __init__.py
│   │           ├── tickers.py
│   │           ├── options.py
│   │           ├── favorites.py
│   │           ├── settings.py
│   │           └── export.py
│   │
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py          # 設定管理
│   │   ├── security.py        # セキュリティ
│   │   └── cache.py           # キャッシュ管理
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── ticker_loader.py   # 銘柄リスト取得サービス
│   │   ├── option_calculator.py # オプション計算サービス
│   │   ├── data_manager.py    # データ管理サービス
│   │   └── export_service.py  # エクスポートサービス
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── ticker.py          # Tickerモデル
│   │   ├── option.py          # Optionモデル
│   │   ├── settings.py        # Settingsモデル
│   │   └── response.py        # レスポンスモデル
│   │
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── ticker.py          # Tickerスキーマ
│   │   ├── option.py          # Optionスキーマ
│   │   ├── settings.py        # Settingsスキーマ
│   │   └── request.py         # リクエストスキーマ
│   │
│   └── utils/
│       ├── __init__.py
│       ├── validators.py      # バリデーション
│       └── helpers.py         # ヘルパー関数
│
├── data/                       # データ保存ディレクトリ
│   ├── favorites.json
│   ├── settings.json
│   └── cache/
│
├── tests/
│   ├── __init__.py
│   ├── test_tickers.py
│   ├── test_options.py
│   └── test_calculator.py
│
├── .env                        # 環境変数
├── .env.example
├── requirements.txt
├── pyproject.toml
└── pytest.ini
```

---

## 🎨 UIコンポーネント設計

### 主要コンポーネント

#### 1. TickerSearchForm
```typescript
interface TickerSearchFormProps {
  onSearch: (query: string, filters: TickerFilters) => void;
  sources: TickerSource[];
  initialQuery?: string;
}
```

**機能**:
- 銘柄検索
- データソース選択
- セクターフィルター
- お気に入りへの追加

#### 2. OptionTable
```typescript
interface OptionTableProps {
  data: OptionData[];
  onSort: (column: string, direction: 'asc' | 'desc') => void;
  onFilter: (filters: OptionFilters) => void;
  optionType: 'call' | 'put';
}
```

**機能**:
- オプションデータ表示
- ソート機能
- フィルタリング
- 詳細表示

#### 3. OptionScatterChart
```typescript
interface OptionScatterChartProps {
  data: OptionData[];
  atmPrice: number;
  optionType: 'call' | 'put';
  theme?: 'light' | 'dark';
}
```

**機能**:
- 散布図表示
- ATMライン表示
- ツールチップ
- ズーム機能

#### 4. IVSmileChart
```typescript
interface IVSmileChartProps {
  data: OptionData[];
  atmPrice: number;
  showAverage?: boolean;
}
```

**機能**:
- IVスマイル曲線
- ATMライン
- データポイント表示

---

## 🗄️ データモデル

### TypeScript型定義

```typescript
// Ticker型
export interface Ticker {
  ticker: string;
  name: string;
  sector: string;
  industry: string;
  list: string;
  marketCap?: number;
}

// Option型
export interface Option {
  strike: number;
  lastPrice: number;
  bid: number;
  ask: number;
  volume: number;
  openInterest: number;
  impliedVolatility: number;
  inTheMoney: boolean;
  theoreticalPrice?: number;
  priceDifference?: number;
  theoreticalRatio?: number;
}

// OptionChain型
export interface OptionChain {
  ticker: string;
  underlyingPrice: number;
  expiration: string;
  daysToExpiration: number;
  dividendYield: number;
  historicalVolatility: number;
  availableExpirations: string[];
  calls: Option[];
  puts: Option[];
}

// Settings型
export interface Settings {
  riskFreeRate: number;
  volatilityPeriod: number;
  binomialSteps: number;
  defaultOptionType: 'call' | 'put';
  theme: 'light' | 'dark';
}

// Favorites型
export interface Favorite {
  ticker: string;
  name: string;
  addedAt: string;
}
```

### Python Pydanticモデル

```python
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class TickerModel(BaseModel):
    ticker: str
    name: str
    sector: str
    industry: str
    list: str
    market_cap: Optional[float] = None

class OptionModel(BaseModel):
    strike: float
    last_price: float
    bid: float
    ask: float
    volume: int
    open_interest: int
    implied_volatility: float
    in_the_money: bool
    theoretical_price: Optional[float] = None
    price_difference: Optional[float] = None
    theoretical_ratio: Optional[float] = None

class OptionChainModel(BaseModel):
    ticker: str
    underlying_price: float
    expiration: str
    days_to_expiration: int
    dividend_yield: float
    historical_volatility: float
    available_expirations: List[str]
    calls: List[OptionModel]
    puts: List[OptionModel]

class SettingsModel(BaseModel):
    risk_free_rate: float = Field(default=0.04478)
    volatility_period: int = Field(default=20)
    binomial_steps: int = Field(default=100)
    default_option_type: str = Field(default="call")
    theme: str = Field(default="light")
```

---

## 🔐 セキュリティ

### CORS設定
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # 開発環境
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### レート制限
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.get("/api/v1/options/{ticker}")
@limiter.limit("30/minute")
async def get_options(ticker: str):
    ...
```

### 入力バリデーション
- Pydanticによる自動バリデーション
- カスタムバリデーター追加

---

## 📊 キャッシュ戦略

### バックエンドキャッシュ
```python
from aiocache import cached
from aiocache.serializers import JsonSerializer

@cached(ttl=3600, serializer=JsonSerializer())
async def get_sp500_tickers():
    # 1時間キャッシュ
    ...

@cached(ttl=900, serializer=JsonSerializer())
async def get_historical_volatility(ticker: str):
    # 15分キャッシュ
    ...
```

### フロントエンドキャッシュ
```typescript
// TanStack Queryによるキャッシュ
const { data } = useQuery({
  queryKey: ['tickers', source],
  queryFn: () => fetchTickers(source),
  staleTime: 1000 * 60 * 60, // 1時間
  cacheTime: 1000 * 60 * 60 * 24, // 24時間
});
```

---

## 🧪 テスト戦略

### フロントエンドテスト
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: React Testing Library
- **E2E Tests**: Playwright

### バックエンドテスト
- **Unit Tests**: pytest
- **API Tests**: pytest + httpx
- **Coverage**: pytest-cov (目標: 80%以上)

---

## 🚀 デプロイ設定

### 環境変数

#### フロントエンド (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME=Option Analyzer Pro
NEXT_PUBLIC_VERSION=1.0.0
```

#### バックエンド (.env)
```bash
# FastAPI
APP_NAME=Option Analyzer Pro API
APP_VERSION=1.0.0
DEBUG=True
ALLOWED_ORIGINS=http://localhost:3000

# データ保存
DATA_DIR=./data
CACHE_DIR=./data/cache

# レート制限
RATE_LIMIT_GENERAL=100/minute
RATE_LIMIT_DATA=30/minute
RATE_LIMIT_CALC=50/minute
```

---

## 📝 開発ワークフロー

### ブランチ戦略
- `main`: 本番環境
- `develop`: 開発環境
- `feature/*`: 機能開発
- `fix/*`: バグ修正

### コミット規約
```
<type>(<scope>): <subject>

feat(frontend): Add option scatter chart
fix(api): Fix ticker search pagination
docs: Update API specification
```

---

**最終更新**: 2025-11-10
