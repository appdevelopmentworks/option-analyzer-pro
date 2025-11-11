# Option Analyzer Pro - プロジェクト概要

## 📋 プロジェクト情報

### プロジェクト名
**Option Analyzer Pro**

### 目的
米国株式オプションの理論価格を計算し、市場価格との差分を可視化することで、アービトラージ機会を発見するためのWebアプリケーション。

### 元プロジェクト
- **名称**: オプション理論価格ツール (option-theory-tool)
- **技術**: Streamlit + Python
- **場所**: `C:\Users\hartm\Desktop\option-theory-tool`

### 移植先技術スタック
- **フロントエンド**: Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **バックエンド**: FastAPI + Python
- **開発環境**: Claude Code対応

---

## 🎯 プロジェクトの目標

### 主要目標
1. Streamlit版の全機能をNext.js 15に移植
2. より洗練されたUI/UXの提供
3. モバイル対応の強化
4. パフォーマンスの向上
5. 本番環境へのデプロイ対応

### 追加目標
- ダークモード対応
- リアルタイムデータ更新
- 複数銘柄の同時比較機能
- データエクスポート機能の強化

---

## 👤 ユーザー情報

### ターゲットユーザー
- オプショントレーダー
- 個人投資家
- クオンツアナリスト
- 金融工学の学生・研究者

### ユーザーの目的
1. 割安なオプションの発見
2. アービトラージ機会の特定
3. オプション価格の理論的分析
4. 市場のボラティリティ分析

---

## 🌟 主要機能

### 1. 銘柄選択機能
- S&P 500銘柄リスト
- S&P 400銘柄リスト
- NASDAQ銘柄リスト
- CSVファイルアップロード
- 手動入力
- 検索・フィルタリング機能
- お気に入り銘柄管理

### 2. オプション理論価格計算
- Black-Scholesモデル（ヨーロピアンオプション）
- 二項ツリーモデル（アメリカンオプション）
- ヒストリカルボラティリティ自動取得
- 配当利回り考慮
- カスタムパラメータ設定

### 3. データ可視化
- 散布図（出来高 vs 割安度）
- IVスマイルチャート
- 価格比較チャート（市場価格 vs 理論価格）
- 出来高比較チャート

### 4. データ分析
- ITM/OTMフィルター
- 出来高フィルター
- 割安度ソート
- 統計情報表示

### 5. データ管理
- お気に入り銘柄の保存
- 設定の保存
- CSVエクスポート
- 分析履歴

---

## 🏗️ システムアーキテクチャ

### 全体構成
```
┌─────────────────┐
│   ユーザー      │
└────────┬────────┘
         │
         │ HTTPS
         ▼
┌─────────────────┐
│  Next.js 15     │
│  (Frontend)     │
│  Port: 3000     │
└────────┬────────┘
         │
         │ REST API
         ▼
┌─────────────────┐
│  FastAPI        │
│  (Backend)      │
│  Port: 8000     │
└────────┬────────┘
         │
         │
         ▼
┌─────────────────┐
│  yfinance       │
│  Yahoo Finance  │
└─────────────────┘
```

### フロントエンド構成
```
frontend/
├── app/                     # Next.js App Router
│   ├── page.tsx            # ホームページ
│   ├── analyze/            # 分析ページ
│   ├── favorites/          # お気に入りページ
│   ├── settings/           # 設定ページ
│   └── api/                # APIルート（プロキシ）
│
├── components/             # Reactコンポーネント
│   ├── ui/                # shadcn/uiコンポーネント
│   ├── charts/            # チャートコンポーネント
│   ├── tables/            # テーブルコンポーネント
│   └── forms/             # フォームコンポーネント
│
├── lib/                   # ユーティリティ
│   ├── api.ts            # APIクライアント
│   ├── utils.ts          # 汎用関数
│   └── types.ts          # TypeScript型定義
│
└── hooks/                 # カスタムフック
    ├── useTickerList.ts
    ├── useOptionData.ts
    └── useFavorites.ts
```

### バックエンド構成
```
backend/
├── app/
│   ├── main.py            # FastAPIアプリケーション
│   ├── routers/           # APIルーター
│   │   ├── tickers.py    # 銘柄リスト取得API
│   │   ├── options.py    # オプション分析API
│   │   └── favorites.py  # お気に入りAPI
│   │
│   ├── services/          # ビジネスロジック
│   │   ├── ticker_loader.py
│   │   ├── option_calculator.py
│   │   └── data_manager.py
│   │
│   └── models/            # データモデル
│       ├── ticker.py
│       ├── option.py
│       └── settings.py
│
└── requirements.txt       # Python依存関係
```

---

## 📊 データフロー

### 1. 銘柄リスト取得
```
User → Frontend → Backend API → Wikipedia/NASDAQ → Backend → Frontend → User
```

### 2. オプション分析
```
User (銘柄選択)
  ↓
Frontend → Backend API
  ↓
yfinance (データ取得)
  ↓
Option Calculator (理論価格計算)
  ↓
Backend → Frontend
  ↓
Chart/Table表示
```

---

## 🔧 技術仕様

### フロントエンド技術
- **Framework**: Next.js 15.0+ (App Router)
- **言語**: TypeScript 5.0+
- **スタイリング**: Tailwind CSS 3.4+
- **UIコンポーネント**: shadcn/ui
- **チャート**: Recharts
- **状態管理**: React Hooks + TanStack Query
- **フォーム**: React Hook Form + Zod
- **HTTPクライアント**: Axios

### バックエンド技術
- **Framework**: FastAPI 0.104+
- **言語**: Python 3.11+
- **データ取得**: yfinance
- **数値計算**: NumPy, SciPy
- **バリデーション**: Pydantic
- **CORS**: fastapi-cors-middleware
- **サーバー**: Uvicorn

---

## 🎨 デザイン要件

### カラースキーム
- **プライマリ**: Blue (#3B82F6)
- **セカンダリ**: Green (#10B981) - 割安表示
- **アクセント**: Red (#EF4444) - 割高表示
- **背景**: White/Dark Gray
- **テキスト**: Gray-900/White

### レスポンシブ対応
- **モバイル**: 320px - 767px
- **タブレット**: 768px - 1023px
- **デスクトップ**: 1024px以上

### アクセシビリティ
- WCAG 2.1 AA準拠
- キーボードナビゲーション対応
- スクリーンリーダー対応

---

## 📝 開発ガイドライン

### コーディング規約
- **TypeScript**: ESLintルールに準拠
- **Python**: PEP 8に準拠
- **コミットメッセージ**: Conventional Commits

### ファイル命名規則
- **コンポーネント**: PascalCase (例: `OptionTable.tsx`)
- **ユーティリティ**: camelCase (例: `formatPrice.ts`)
- **API**: snake_case (例: `get_ticker_list.py`)

### テスト要件
- **フロントエンド**: Jest + React Testing Library
- **バックエンド**: pytest
- **E2E**: Playwright

---

## 🚀 デプロイ戦略

### 開発環境
- **フロントエンド**: localhost:3000
- **バックエンド**: localhost:8000

### 本番環境（候補）
- **フロントエンド**: Vercel
- **バックエンド**: Railway / Render / AWS Lambda
- **代替**: Docker + VPS

---

## 📅 開発フェーズ

### Phase 1: セットアップ ✅
- プロジェクト構造作成
- ドキュメント整備
- 開発環境構築

### Phase 2: バックエンド開発
- FastAPI基本構造
- API エンドポイント実装
- 既存Python計算ロジックの移植

### Phase 3: フロントエンド開発
- Next.js基本構造
- UIコンポーネント実装
- API連携

### Phase 4: 統合・テスト
- フロントエンド・バックエンド統合
- 機能テスト
- バグ修正

### Phase 5: 本番リリース
- パフォーマンス最適化
- セキュリティ監査
- デプロイ

---

## 🔗 関連リンク

### 元プロジェクト
- `C:\Users\hartm\Desktop\option-theory-tool`

### 参考資料
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [yfinance Documentation](https://pypi.org/project/yfinance/)

---

## 👨‍💻 開発者情報

**開発者**: Shin  
**役割**: フルスタック開発  
**開発環境**: Claude Code + AI Assistant  

---

**最終更新**: 2025-11-10
