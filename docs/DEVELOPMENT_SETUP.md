# 開発セットアップガイド

このドキュメントでは、Option Analyzer Proの開発環境セットアップ手順を説明します。

## 📋 前提条件

以下のソフトウェアがインストールされていることを確認してください：

- **Node.js**: 20.x以上
- **Python**: 3.11.x以上
- **Git**: 最新版
- **エディター**: VS Code推奨

---

## 🚀 クイックスタート

### 1. リポジトリのクローン

```bash
cd C:\Users\hartm\Desktop\option-analyzer-pro
```

### 2. バックエンドのセットアップ

```bash
# backendディレクトリに移動
cd backend

# 仮想環境の作成（推奨）
python -m venv venv

# 仮想環境の有効化
# Windows
venv\Scripts\activate
# Mac/Linux
# source venv/bin/activate

# 依存関係のインストール
pip install -r requirements.txt

# 環境変数ファイルの作成
copy .env.example .env
# または手動で .env ファイルを作成

# サーバーの起動
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

バックエンドが起動したら、ブラウザで以下にアクセス：
- API: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

### 3. フロントエンドのセットアップ

**新しいターミナルウィンドウを開いて：**

```bash
# frontendディレクトリに移動
cd frontend

# 依存関係のインストール
npm install

# 環境変数ファイルの作成
copy .env.example .env.local
# または手動で .env.local ファイルを作成

# 開発サーバーの起動
npm run dev
```

フロントエンドが起動したら、ブラウザで以下にアクセス：
- アプリケーション: http://localhost:3000

---

## 📁 プロジェクト構造の理解

### バックエンド（FastAPI）

```
backend/
├── app/
│   ├── main.py              # FastAPIアプリケーションのエントリーポイント
│   ├── api/v1/              # APIエンドポイント
│   ├── services/            # ビジネスロジック（元のStreamlitコードを移植）
│   ├── models/              # Pydanticモデル
│   └── core/                # 設定・ユーティリティ
├── data/                    # データ保存ディレクトリ
└── requirements.txt         # Python依存関係
```

### フロントエンド（Next.js 15）

```
frontend/
├── app/                     # Next.js App Router
│   ├── page.tsx            # ホームページ
│   ├── analyze/            # 分析ページ
│   └── api/                # APIルート
├── components/              # Reactコンポーネント
├── lib/                     # ユーティリティ・API
└── hooks/                   # カスタムフック
```

---

## 🔧 環境変数の設定

### バックエンド (.env)

```bash
# アプリケーション設定
APP_NAME=Option Analyzer Pro API
APP_VERSION=1.0.0
DEBUG=True

# CORS設定
ALLOWED_ORIGINS=http://localhost:3000

# データディレクトリ
DATA_DIR=./data
CACHE_DIR=./data/cache

# レート制限（オプション）
RATE_LIMIT_GENERAL=100/minute
RATE_LIMIT_DATA=30/minute
RATE_LIMIT_CALC=50/minute
```

### フロントエンド (.env.local)

```bash
# API URL
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1

# アプリケーション情報
NEXT_PUBLIC_APP_NAME=Option Analyzer Pro
NEXT_PUBLIC_VERSION=1.0.0
```

---

## 🧪 開発ツール

### VS Code拡張機能（推奨）

#### Python開発
- Python
- Pylance
- Python Debugger

#### Next.js/React開発
- ES7+ React/Redux/React-Native snippets
- ESLint
- Prettier - Code formatter
- Tailwind CSS IntelliSense

#### 共通
- GitLens
- Error Lens
- Auto Rename Tag
- Path Intellisense

### VS Code設定（.vscode/settings.json）

プロジェクトルートに以下のファイルを作成：

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[python]": {
    "editor.defaultFormatter": "ms-python.black-formatter",
    "editor.formatOnSave": true
  },
  "python.linting.enabled": true,
  "python.linting.pylintEnabled": true,
  "python.formatting.provider": "black"
}
```

---

## 📝 開発ワークフロー

### 1. 機能開発の流れ

#### バックエンドAPIの作成

1. **モデル定義** (`app/models/`)
```python
# app/models/ticker.py
from pydantic import BaseModel

class Ticker(BaseModel):
    ticker: str
    name: str
    sector: str
```

2. **サービス実装** (`app/services/`)
```python
# app/services/ticker_loader.py
async def get_sp500_tickers():
    # 元のStreamlitコードから移植
    ...
```

3. **エンドポイント作成** (`app/api/v1/endpoints/`)
```python
# app/api/v1/endpoints/tickers.py
from fastapi import APIRouter

router = APIRouter()

@router.get("/list")
async def get_ticker_list():
    ...
```

#### フロントエンドコンポーネントの作成

1. **型定義** (`lib/types/`)
```typescript
// lib/types/ticker.ts
export interface Ticker {
  ticker: string;
  name: string;
  sector: string;
}
```

2. **APIクライアント** (`lib/api/`)
```typescript
// lib/api/tickers.ts
export async function fetchTickers(source: string) {
  const response = await axios.get(`/tickers/list?source=${source}`);
  return response.data;
}
```

3. **カスタムフック** (`hooks/`)
```typescript
// hooks/useTickerList.ts
export function useTickerList(source: string) {
  return useQuery({
    queryKey: ['tickers', source],
    queryFn: () => fetchTickers(source),
  });
}
```

4. **コンポーネント** (`components/`)
```typescript
// components/tables/TickerTable.tsx
export function TickerTable({ data }: TickerTableProps) {
  ...
}
```

### 2. デバッグ

#### バックエンドデバッグ

**VS Codeデバッガー設定** (`.vscode/launch.json`)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Python: FastAPI",
      "type": "python",
      "request": "launch",
      "module": "uvicorn",
      "args": [
        "app.main:app",
        "--reload",
        "--host",
        "0.0.0.0",
        "--port",
        "8000"
      ],
      "cwd": "${workspaceFolder}/backend"
    }
  ]
}
```

#### フロントエンドデバッグ

**Chrome DevToolsを使用**
1. `npm run dev`でサーバー起動
2. ChromeでDevToolsを開く（F12）
3. Sourcesタブでブレークポイント設定

### 3. テスト実行

#### バックエンドテスト

```bash
cd backend

# すべてのテスト実行
pytest

# カバレッジ付き
pytest --cov=app --cov-report=html

# 特定のテストファイル
pytest tests/test_options.py

# 特定のテスト関数
pytest tests/test_options.py::test_calculate_option_price
```

#### フロントエンドテスト

```bash
cd frontend

# すべてのテスト実行
npm test

# ウォッチモード
npm test -- --watch

# カバレッジ
npm test -- --coverage

# E2Eテスト
npm run test:e2e
```

---

## 🐛 トラブルシューティング

### よくある問題

#### 1. ポートが既に使用されている

**問題**: `Port 8000 is already in use`

**解決方法**:
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID [プロセスID] /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

#### 2. Pythonパッケージのインストールエラー

**問題**: `pip install`でエラー

**解決方法**:
```bash
# pipをアップグレード
python -m pip install --upgrade pip

# キャッシュをクリア
pip cache purge

# 再インストール
pip install -r requirements.txt --no-cache-dir
```

#### 3. Next.jsのビルドエラー

**問題**: `npm run build`でエラー

**解決方法**:
```bash
# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install

# キャッシュをクリア
npm cache clean --force
```

#### 4. CORS エラー

**問題**: フロントエンドからAPIにアクセスできない

**解決方法**:
- バックエンドの`.env`でCORS設定を確認
- `ALLOWED_ORIGINS=http://localhost:3000`が正しいか確認

#### 5. yfinanceでデータ取得エラー

**問題**: `No data found`エラー

**解決方法**:
- インターネット接続を確認
- ティッカーコードが正しいか確認
- Yahoo Financeのサービス状態を確認

---

## 🔍 デバッグツール

### バックエンド

#### FastAPI自動ドキュメント
- **Swagger UI**: http://localhost:8000/docs
  - インタラクティブなAPI仕様書
  - 直接APIをテスト可能

- **ReDoc**: http://localhost:8000/redoc
  - 読みやすいドキュメント形式

#### ログ出力
```python
import logging

logger = logging.getLogger(__name__)
logger.info("デバッグメッセージ")
```

### フロントエンド

#### React Developer Tools
- Chrome拡張機能をインストール
- コンポーネントツリーの確認
- Propsとstateの検査

#### TanStack Query Devtools
```typescript
// app/layout.tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

<ReactQueryDevtools initialIsOpen={false} />
```

---

## 📚 学習リソース

### 公式ドキュメント
- [Next.js 15](https://nextjs.org/docs)
- [FastAPI](https://fastapi.tiangolo.com/)
- [React 19](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

### 推奨チュートリアル
- [Next.js App Router入門](https://nextjs.org/learn)
- [FastAPI入門](https://fastapi.tiangolo.com/tutorial/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

---

## 💡 開発のヒント

### パフォーマンス最適化
1. **React Query**のキャッシュを活用
2. Next.jsの**画像最適化**を使用
3. **lazy loading**でコンポーネント遅延読み込み
4. FastAPIの**非同期処理**を活用

### コードの品質
1. **ESLint/Prettier**で一貫性を保つ
2. **型安全性**を最大限活用（TypeScript/Pydantic）
3. **コンポーネントの再利用性**を意識
4. **適切なエラーハンドリング**

### Git運用
```bash
# 機能ブランチ作成
git checkout -b feature/option-table

# コミット
git add .
git commit -m "feat(frontend): Add option table component"

# プッシュ
git push origin feature/option-table
```

---

## 🤝 サポート

問題が発生した場合：

1. **ドキュメントを確認**: `/docs`フォルダー内
2. **ログを確認**: エラーメッセージを詳しく読む
3. **Claude Code**: AI支援で問題解決

---

**最終更新**: 2025-11-10
