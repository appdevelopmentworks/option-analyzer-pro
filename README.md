# 📊 Option Analyzer Pro

米国株式オプションの理論価格を計算し、市場価格との差分を可視化する高性能Webアプリケーション。アービトラージ機会の発見をサポートします。

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Python](https://img.shields.io/badge/Python-3.11-yellow)

---

## 🌟 特徴

### 🎯 主要機能（v2.0完了）

- **📈 理論価格計算**
  - Black-Scholesモデル（ヨーロピアンオプション）
  - 二項ツリーモデル（アメリカンオプション）
  - ヒストリカルボラティリティ自動取得
  - 配当利回り考慮
  - ギリシャ指標（Delta、Gamma、Theta、Vega、Rho）自動計算

- **🔍 高度な銘柄選択**
  - S&P 500/400、NASDAQ銘柄対応
  - 強力な検索・フィルタリング機能
  - お気に入り管理（ローカルストレージ）
  - 複数銘柄同時比較（最大5銘柄）

- **📊 データ可視化**
  - 価格比較チャート（市場価格 vs 理論価格）
  - IVスマイルチャート（ボラティリティ分布）
  - 出来高比較チャート（流動性分析）
  - 散布図（出来高 vs 理論比率）
  - Put/Call Ratio 表示

- **💼 ポートフォリオ管理**
  - 複数ポジションの一括管理
  - 未実現損益（P&L）自動計算
  - ギリシャ指標の合計表示
  - 現在価格の自動更新

- **⚙️ カスタマイズ機能**
  - ダークモード対応
  - 計算パラメータのカスタマイズ
  - CSVエクスポート機能
  - テーブルソート機能（全12列対応）

- **📚 包括的なマニュアル**
  - オプション取引の基礎解説
  - 機能別の詳細ガイド
  - よくある質問（FAQ）
  - トラブルシューティング
  - 用語集

- **⚡ 最新技術スタック**
  - Next.js 15 App Router
  - React 19
  - FastAPI + Python 3.11
  - TypeScript + Tailwind CSS
  - shadcn/ui
  - TanStack Query（React Query）

---

## 🏗️ アーキテクチャ

```
┌─────────────────────────┐
│   Next.js 15 Frontend   │  ← TypeScript + Tailwind CSS + shadcn/ui
│   (React 19)            │
└───────────┬─────────────┘
            │ REST API
            ▼
┌─────────────────────────┐
│   FastAPI Backend       │  ← Python 3.11 + yfinance
│   (Uvicorn)             │
└───────────┬─────────────┘
            │
            ▼
┌─────────────────────────┐
│   Yahoo Finance API     │  ← リアルタイム市場データ
└─────────────────────────┘
```

---

## 📁 プロジェクト構造

```
option-analyzer-pro/
├── 📁 frontend/              # Next.js 15アプリケーション
│   ├── app/                 # App Router
│   │   ├── analyze/        # オプション分析ページ
│   │   ├── compare/        # 銘柄比較ページ
│   │   ├── portfolio/      # ポートフォリオ管理
│   │   ├── favorites/      # お気に入り
│   │   ├── manual/         # ユーザーマニュアル
│   │   └── settings/       # 設定
│   ├── components/         # Reactコンポーネント
│   │   ├── analysis/       # 分析用コンポーネント
│   │   ├── charts/         # チャートコンポーネント
│   │   ├── layout/         # レイアウトコンポーネント
│   │   └── ui/             # shadcn/ui コンポーネント
│   ├── lib/                # ユーティリティ・API
│   │   ├── api/            # APIクライアント
│   │   └── types.ts        # 型定義
│   └── hooks/              # カスタムフック
│
├── 📁 backend/              # FastAPIアプリケーション
│   ├── app/
│   │   ├── api/v1/         # APIエンドポイント
│   │   │   └── endpoints/  # 機能別エンドポイント
│   │   ├── services/       # ビジネスロジック
│   │   ├── models/         # データモデル
│   │   └── core/           # コア機能
│   ├── data/               # データ保存（JSONファイル）
│   └── requirements.txt    # Python依存関係
│
├── 📁 docs/                 # 技術ドキュメント
│   ├── PROJECT_OVERVIEW.md
│   ├── API_SPECIFICATION.md
│   ├── TECHNICAL_SPECIFICATION.md
│   └── DEVELOPMENT_SETUP.md
│
├── setup.bat               # 初回セットアップスクリプト（Windows）
├── setup_en.bat            # セットアップスクリプト（英語版）
├── start.bat               # 起動スクリプト（Windows）
├── start.sh                # 起動スクリプト（Mac/Linux）
├── .gitignore              # Git除外設定
└── README.md               # このファイル
```

---

## 🚀 クイックスタート

### 前提条件

- **Node.js** 20.x以上
- **Python** 3.11.x以上
- **Git**

### ⚡ 初回セットアップ（初めての方）

#### Windows の場合

プロジェクトをダウンロードしたら、まず初回セットアップを実行します：

```bash
# ダブルクリックまたはコマンドラインから
setup.bat
```

このスクリプトが自動的に以下を行います：
- ✅ Python/Node.jsのバージョン確認
- ✅ Pythonパッケージのインストール
- ✅ Node.jsパッケージのインストール
- ✅ 環境変数ファイルの作成
- ✅ データディレクトリの作成

**所要時間**: 5〜10分（インターネット速度による）

#### Mac/Linux の場合

```bash
# 実行権限を付与（初回のみ）
chmod +x setup.sh

# セットアップ実行
./setup.sh
```

### 📦 簡単起動（セットアップ後）

セットアップが完了したら、以下のコマンドで起動します：

#### Windows の場合

```bash
# ダブルクリックまたはコマンドラインから
start.bat
```

#### Mac/Linux の場合

```bash
# 実行権限を付与（初回のみ）
chmod +x start.sh

# 起動
./start.sh
```

#### npm を使う場合

```bash
# プロジェクトルートで
npm install
npm run dev
```

✅ **バックエンド**: http://localhost:8000
✅ **フロントエンド**: http://localhost:3000
📚 **API ドキュメント**: http://localhost:8000/docs

---

### 手動インストール（詳細）

#### 1. バックエンド

```bash
# プロジェクトルートに移動
cd option-analyzer-pro/backend

# 仮想環境作成（推奨）
python -m venv venv

# 仮想環境有効化
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

# 依存関係インストール
pip install -r requirements.txt

# 環境変数設定
copy .env.example .env

# サーバー起動
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

✅ バックエンド起動: http://localhost:8000
📚 API ドキュメント: http://localhost:8000/docs

#### 2. フロントエンド

```bash
# 新しいターミナルで
cd option-analyzer-pro/frontend

# 依存関係インストール
npm install

# 環境変数設定
copy .env.example .env.local

# 開発サーバー起動
npm run dev
```

✅ アプリケーション起動: http://localhost:3000

---

## 📖 使い方

### 基本的なワークフロー

1. **銘柄選択**
   - 検索ボックスでティッカーまたは会社名を入力
   - 候補から分析したい銘柄を選択
   - お気に入りに登録して次回から素早くアクセス

2. **オプション分析**
   - 満期日を選択
   - コール/プットを選択
   - テーブルで理論価格との差分を確認
   - 列ヘッダーをクリックしてソート

3. **結果の活用**
   - 理論比率が110%以上のオプションを探す
   - 出来高が十分あることを確認
   - チャートで全体像を把握
   - CSVエクスポートで詳細分析

4. **ポートフォリオ管理**
   - 購入したポジションを登録
   - 損益とギリシャ指標を自動追跡
   - リスク管理に活用

### 主要画面

#### 🏠 ホーム画面（/）
- アプリの概要
- クイックアクセスリンク
- 最新情報

#### 📊 分析画面（/analyze）
- オプション一覧テーブル（ソート機能付き）
- 理論価格自動計算
- 4つのインタラクティブチャート
- Put/Call Ratio表示
- CSVエクスポート

#### 📈 比較画面（/compare）
- 最大5銘柄の同時比較
- サマリーカード表示
- 比較チャート

#### 💼 ポートフォリオ（/portfolio）
- 複数ポジションの一括管理
- P&L自動計算
- ギリシャ指標の合計表示

#### ⭐ お気に入り（/favorites）
- よく見る銘柄の保存
- ワンクリックで分析画面へ

#### 📚 マニュアル（/manual）
- オプション取引の基礎
- 機能別ガイド
- FAQ・トラブルシューティング
- 用語集

#### ⚙️ 設定（/settings）
- ダークモード切り替え
- 計算パラメータのカスタマイズ
- データのエクスポート・インポート

---

## 🔧 技術スタック詳細

### フロントエンド

| 技術 | 用途 |
|-----|------|
| Next.js 15 | フレームワーク |
| React 19 | UIライブラリ |
| TypeScript | 型安全性 |
| Tailwind CSS | スタイリング |
| shadcn/ui | UIコンポーネント |
| Recharts | データ可視化 |
| TanStack Query | 状態管理 |
| Axios | HTTP通信 |

### バックエンド

| 技術 | 用途 |
|-----|------|
| FastAPI | Webフレームワーク |
| Python 3.11 | プログラミング言語 |
| yfinance | データ取得 |
| NumPy/SciPy | 数値計算 |
| Pydantic | データバリデーション |
| Uvicorn | ASGIサーバー |

---

## 📚 ドキュメント

詳細なドキュメントは`/docs`フォルダーにあります：

| ドキュメント | 説明 |
|------------|------|
| [PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) | プロジェクト概要・要求定義 |
| [API_SPECIFICATION.md](docs/API_SPECIFICATION.md) | API仕様書 |
| [TECHNICAL_SPECIFICATION.md](docs/TECHNICAL_SPECIFICATION.md) | 技術仕様書 |
| [DEVELOPMENT_SETUP.md](docs/DEVELOPMENT_SETUP.md) | 開発環境セットアップ |

---

## 🧪 テスト

### バックエンド

```bash
cd backend

# 全テスト実行
pytest

# カバレッジ付き
pytest --cov=app --cov-report=html
```

### フロントエンド

```bash
cd frontend

# 全テスト実行
npm test

# E2Eテスト
npm run test:e2e
```

---

## 🚢 デプロイ

### 開発環境

- **フロントエンド**: http://localhost:3000
- **バックエンド**: http://localhost:8000

### 本番環境（推奨構成）

- **フロントエンド**: Vercel
- **バックエンド**: Railway / Render / AWS Lambda
- **代替**: Docker + VPS

---

## 🤝 開発に参加

### セットアップ

詳細な開発環境セットアップは [DEVELOPMENT_SETUP.md](docs/DEVELOPMENT_SETUP.md) を参照してください。

### コーディング規約

- **TypeScript**: ESLint準拠
- **Python**: PEP 8準拠
- **コミット**: Conventional Commits

### ブランチ戦略

```
main           ← 本番環境
  └─ develop   ← 開発環境
      ├─ feature/* ← 機能開発
      └─ fix/*     ← バグ修正
```

---

## ⚠️ 注意事項

### 投資判断について

このツールは**分析補助ツール**です。実際の投資判断は自己責任で行ってください。

### データについて

- データはYahoo Finance（yfinance）から取得
- リアルタイムではなく、若干の遅延あり
- 重要な取引前には公式データを確認してください

### 計算の前提

- ボラティリティは一定と仮定
- 無リスク金利は一定と仮定
- 取引コストは考慮していません

---

## 🔗 関連リンク

### 元プロジェクト

- **option-theory-tool** (Streamlit版)
  - 場所: `C:\Users\hartm\Desktop\option-theory-tool`

### 公式ドキュメント

- [Next.js](https://nextjs.org/docs)
- [FastAPI](https://fastapi.tiangolo.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [yfinance](https://pypi.org/project/yfinance/)

---

## 👨‍💻 開発者

**Shin**  
AI Engineer  

---

## 📝 ライセンス

個人利用・教育目的で自由に使用できます。  
商用利用の場合は作者に連絡してください。

---

## 🙏 謝辞

- [yfinance](https://github.com/ranaroussi/yfinance) - データ取得
- [Next.js](https://nextjs.org/) - フロントエンドフレームワーク
- [FastAPI](https://fastapi.tiangolo.com/) - バックエンドフレームワーク
- [shadcn/ui](https://ui.shadcn.com/) - UIコンポーネント
- [Claude Code](https://claude.ai/code) - AI開発支援

---

## 📈 ロードマップ

### v1.0 ✅ (完了)
- ✅ 基本機能実装
- ✅ オプション理論価格計算
- ✅ データ可視化
- ✅ Black-Scholes & 二項ツリーモデル
- ✅ 銘柄検索・フィルタリング
- ✅ お気に入り機能

### v1.1 ✅ (完了)
- ✅ ギリシャ指標の詳細表示（Delta, Gamma, Theta, Vega, Rho）
- ✅ 複数銘柄の同時比較機能（最大5銘柄）
- ✅ プットコールレシオ分析
- ✅ データキャッシング（3-10分TTL）
- ✅ ダークモード実装
- ✅ エラーハンドリング改善
- ✅ Toast通知機能
- ✅ 設定の永続化

### v2.0 ✅ (完了)
- ✅ CSVエクスポート機能
- ✅ ポートフォリオ管理（P&L追跡、Greeks集計）
- ✅ テーブルソート機能（全12列対応）
- ✅ お気に入りからの自動分析遷移
- ✅ チャート凡例の配置最適化

### v2.1 (次期バージョン) 🎯
- [ ] 日次アラート機能（条件付き通知）
- [ ] 自動リフレッシュ機能（5-15分間隔）
- [ ] ウォッチリスト機能
- [ ] データ更新時刻表示
- [ ] PDFレポート生成
- [ ] 過去データ履歴表示

### v3.0 (SaaS化時)
- [ ] ユーザー認証（Auth0/Supabase）
- [ ] クラウドデータベース（PostgreSQL）
- [ ] マルチテナント対応
- [ ] サブスクリプション管理
- [ ] チーム共有機能
- [ ] API利用制限管理

### v4.0 (将来)
- [ ] バックテスト機能
- [ ] 機械学習による価格予測
- [ ] モバイルアプリ版
- [ ] マルチ言語対応
- [ ] カスタムストラテジービルダー
- [ ] リスク管理ダッシュボード

---

## 📧 サポート

問題や質問がある場合：

1. **アプリ内マニュアル** (`/manual`) を確認
   - オプション取引の基礎
   - 機能別ガイド
   - よくある質問（FAQ）
   - トラブルシューティング

2. **技術ドキュメント** ([docs/](docs/)) を確認
   - プロジェクト概要
   - API仕様
   - 技術仕様
   - 開発環境セットアップ

3. **GitHub Issues** で質問・バグ報告

4. **Claude Code** で AI支援を活用

---

**Happy Trading! 📊💹**

---

**最終更新**: 2025-11-11
**現在のバージョン**: v2.0.0
