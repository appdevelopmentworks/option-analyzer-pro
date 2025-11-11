# 📦 デプロイメントガイド

## 概要

このアプリケーションはフロントエンド（Next.js）とバックエンド（FastAPI/Python）で構成されています。

---

## ❌ Netlifyへのデプロイについて

### 結論：**Netlifyはバックエンドをサポートしていません**

**Netlify** は**静的サイトホスティングサービス**であり、以下の理由からPythonバックエンドをホストできません：

1. **Netlify Functions** は JavaScript/TypeScript のみサポート（Go/Rustも一部可能）
2. **Python実行環境がない** - Pythonランタイムは提供されていません
3. **長時間実行プロセス不可** - バックエンドAPIサーバーを常時稼働させることができません

### Netlifyで可能なこと

- ✅ フロントエンド（Next.js）のみデプロイ可能
- ✅ 静的サイトとしてビルド＆ホスティング
- ❌ バックエンド（FastAPI）はデプロイ不可

---

## ✅ 推奨デプロイ構成

### オプション1：フロントエンド（Vercel）+ バックエンド（Render）

**最も簡単で推奨される構成**

#### フロントエンド - Vercel（無料）
```bash
# Vercelにデプロイ
cd frontend
vercel deploy --prod
```

**特徴：**
- Next.jsに最適化
- 自動ビルド＆デプロイ
- グローバルCDN
- 無料枠が充実

#### バックエンド - Render（無料枠あり）
```yaml
# render.yaml
services:
  - type: web
    name: option-analyzer-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.11.0
```

**特徴：**
- Python完全サポート
- 無料枠あり（制限付き）
- 自動SSL証明書
- GitHubと連携

**コスト：** 両方無料枠で利用可能

---

### オプション2：Vercel（フロントエンド + バックエンド）

**Vercel Serverless Functions**を使う場合：

#### 手順：
1. バックエンドをNext.js API Routesに移植
2. Python依存関係をJavaScript/TypeScriptで再実装
3. Vercel Serverless Functionsとしてデプロイ

**課題：**
- ❌ Pythonライブラリ（yfinance, numpy, scipy）の移植が必要
- ❌ Black-Scholesなどの数値計算ロジックを再実装
- ❌ 工数が大きい

**推奨しません**

---

### オプション3：Railway（フロントエンド + バックエンド）

**一番シンプルな構成**

```toml
# railway.toml
[build]
builder = "NIXPACKS"

[deploy]
startCommand = "cd frontend && npm run build && cd ../backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
```

**特徴：**
- フロントエンド・バックエンド両方を1つのサービスでホスト
- Python完全サポート
- 簡単なデプロイ
- 月5ドルの無料枠

**コスト：** 無料枠内で動作可能

---

### オプション4：AWS（本格的な本番環境）

#### 構成：
- **Frontend**: S3 + CloudFront
- **Backend**: Lambda + API Gateway または ECS
- **DB**: RDS（将来的に必要な場合）

**特徴：**
- スケーラブル
- 高可用性
- 細かい制御が可能

**コスト：** 従量課金（初期は無料枠内）

---

## 📊 デプロイオプション比較表

| オプション | フロントエンド | バックエンド | コスト（月） | 難易度 | 推奨度 |
|----------|------------|-----------|-----------|--------|--------|
| Vercel + Render | Vercel | Render | 無料 | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Railway | Railway | Railway | 無料-$5 | ⭐ | ⭐⭐⭐⭐ |
| Netlify + Render | Netlify | Render | 無料 | ⭐⭐ | ⭐⭐⭐⭐ |
| AWS | S3/CloudFront | Lambda/ECS | 従量課金 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Netlify単体 | Netlify | ❌不可 | - | - | ❌ |

---

## 🚀 具体的なデプロイ手順

### 推奨：Vercel + Render

#### 1. バックエンドをRenderにデプロイ

**ステップ1：GitHubリポジトリを作成**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/option-analyzer-pro.git
git push -u origin main
```

**ステップ2：Renderアカウント作成**
- https://render.com にアクセス
- GitHubアカウントで登録

**ステップ3：新しいWebサービス作成**
1. "New +" → "Web Service"
2. GitHubリポジトリを接続
3. 以下の設定：
   - **Name**: option-analyzer-backend
   - **Environment**: Python 3.11
   - **Build Command**: `cd backend && pip install -r requirements.txt`
   - **Start Command**: `cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Plan**: Free

**ステップ4：環境変数を設定**
```
DATA_DIR=/opt/render/project/src/backend/data
ALLOWED_ORIGINS=https://your-frontend-url.vercel.app
```

デプロイURL例：`https://option-analyzer-backend.onrender.com`

---

#### 2. フロントエンドをVercelにデプロイ

**ステップ1：Vercelアカウント作成**
- https://vercel.com にアクセス
- GitHubアカウントで登録

**ステップ2：プロジェクトをインポート**
1. "Add New..." → "Project"
2. GitHubリポジトリを選択
3. 以下の設定：
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

**ステップ3：環境変数を設定**
```
NEXT_PUBLIC_API_URL=https://option-analyzer-backend.onrender.com
```

**ステップ4：デプロイ**
- "Deploy" ボタンをクリック

デプロイURL例：`https://option-analyzer-pro.vercel.app`

---

#### 3. CORS設定を更新

バックエンドの `backend/app/core/config.py` を編集：

```python
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://option-analyzer-pro.vercel.app",  # あなたのVercel URL
]
```

Renderで再デプロイ。

---

## 🔧 デプロイ後の確認

### バックエンド確認
```bash
# APIが動作しているか確認
curl https://option-analyzer-backend.onrender.com/health

# APIドキュメント
https://option-analyzer-backend.onrender.com/docs
```

### フロントエンド確認
- ブラウザで https://your-app.vercel.app にアクセス
- 銘柄検索が動作するか確認
- オプションデータが取得できるか確認

---

## ⚠️ 注意事項

### Renderの制限（無料プラン）
- **スリープモード**: 15分間アクセスがないとスリープ（起動に30秒程度）
- **月間750時間**: 1ヶ月間常時稼働可能
- **CPU/メモリ制限**: 0.1 CPU / 512MB RAM

**対策：**
- フロントエンドから定期的にヘルスチェック（Keep-Alive）
- 有料プランにアップグレード（月7ドル〜）

### Yahoo Finance API制限
- **レート制限**: 1秒あたり2000リクエスト、1日あたり48,000リクエスト
- 超過するとエラーが発生

**対策：**
- キャッシュを実装済み（3-10分）
- リクエストを分散

---

## 💰 コスト見積もり

### 無料構成
- **Vercel**: 無料（Hobbyプラン）
- **Render**: 無料（Freeプラン）
- **合計**: **$0/月**

### 推奨構成（小規模運用）
- **Vercel**: 無料（Hobbyプラン）
- **Render**: $7/月（Starter）
- **合計**: **$7/月**

### 本格運用
- **Vercel**: $20/月（Pro）
- **Render**: $25/月（Standard）
- **合計**: **$45/月**

---

## 🔐 セキュリティ対策

### 環境変数の管理
- APIキーなどの機密情報は環境変数で管理
- `.env` ファイルはGitにコミットしない
- Vercel/Renderの環境変数設定を使用

### CORS設定
- 本番環境のURLのみ許可
- ワイルドカード（`*`）は使用しない

### レート制限
- バックエンドにレート制限を実装
- DDoS攻撃への対策

---

## 📈 監視・ログ

### Render
- ダッシュボードでログ確認
- メトリクス監視（CPU、メモリ）

### Vercel
- Analytics機能（無料）
- エラートラッキング

### 推奨ツール
- **Sentry**: エラー監視
- **LogTail**: ログ集約
- **UptimeRobot**: ダウンタイム監視

---

## 🆘 トラブルシューティング

### デプロイに失敗する
1. ビルドログを確認
2. 依存関係が正しくインストールされているか確認
3. 環境変数が設定されているか確認

### APIが動作しない
1. バックエンドのURLが正しいか確認
2. CORS設定を確認
3. ログでエラーメッセージを確認

### データが取得できない
1. Yahoo Finance APIのレート制限を確認
2. ネットワークタブでAPIレスポンスを確認
3. バックエンドのログを確認

---

## 📚 参考リンク

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [Railway Documentation](https://docs.railway.app/)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

---

**最終更新**: 2025-11-11
