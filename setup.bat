@echo off
echo ========================================
echo Option Analyzer Pro - 初回セットアップ
echo ========================================
echo.
echo このスクリプトは以下を自動的に行います:
echo - Pythonパッケージのインストール
echo - Node.jsパッケージのインストール
echo - 環境変数ファイルの作成
echo.
pause
echo.

REM Python と Node.js の確認
echo [確認] 必要なツールがインストールされているか確認中...
echo.

python --version >nul 2>&1
if errorlevel 1 (
    echo [エラー] Pythonが見つかりません
    echo Python 3.11以上をインストールしてください
    echo https://www.python.org/downloads/
    pause
    exit /b 1
)
echo [OK] Python が見つかりました
python --version

node --version >nul 2>&1
if errorlevel 1 (
    echo [エラー] Node.jsが見つかりません
    echo Node.js 20以上をインストールしてください
    echo https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js が見つかりました
node --version

npm --version >nul 2>&1
if errorlevel 1 (
    echo [エラー] npmが見つかりません
    pause
    exit /b 1
)
echo [OK] npm が見つかりました
npm --version

echo.
echo ========================================
echo [1/4] バックエンドのセットアップ
echo ========================================
echo.

REM バックエンドディレクトリに移動
cd backend
if errorlevel 1 (
    echo [エラー] backendディレクトリが見つかりません
    pause
    exit /b 1
)

REM 仮想環境の作成（オプション）
echo 仮想環境を作成しますか？ (推奨)
echo Y: 作成する (推奨)
echo N: スキップ
choice /c YN /n /m "選択 [Y/N]: "
if errorlevel 2 goto skip_venv
if errorlevel 1 goto create_venv

:create_venv
echo.
echo [1-1] Python仮想環境を作成中...
python -m venv venv
if errorlevel 1 (
    echo [エラー] 仮想環境の作成に失敗しました
    pause
    exit /b 1
)
echo [OK] 仮想環境を作成しました

echo.
echo [1-2] 仮想環境を有効化中...
call venv\Scripts\activate.bat
if errorlevel 1 (
    echo [警告] 仮想環境の有効化に失敗しました
    echo グローバル環境にインストールします
)
goto install_backend

:skip_venv
echo 仮想環境の作成をスキップしました

:install_backend
echo.
echo [1-3] Pythonパッケージをインストール中...
echo この処理には数分かかる場合があります...
pip install -r requirements.txt
if errorlevel 1 (
    echo [エラー] パッケージのインストールに失敗しました
    pause
    exit /b 1
)
echo [OK] Pythonパッケージのインストール完了

REM .envファイルの作成
echo.
echo [1-4] 環境変数ファイルを作成中...
if not exist .env (
    copy .env.example .env
    echo [OK] .envファイルを作成しました
) else (
    echo [スキップ] .envファイルは既に存在します
)

cd ..

echo.
echo ========================================
echo [2/4] フロントエンドのセットアップ
echo ========================================
echo.

REM フロントエンドディレクトリに移動
cd frontend
if errorlevel 1 (
    echo [エラー] frontendディレクトリが見つかりません
    pause
    exit /b 1
)

echo [2-1] Node.jsパッケージをインストール中...
echo この処理には数分かかる場合があります...
call npm install
if errorlevel 1 (
    echo [エラー] パッケージのインストールに失敗しました
    pause
    exit /b 1
)
echo [OK] Node.jsパッケージのインストール完了

REM .env.localファイルの作成
echo.
echo [2-2] 環境変数ファイルを作成中...
if not exist .env.local (
    copy .env.example .env.local
    echo [OK] .env.localファイルを作成しました
) else (
    echo [スキップ] .env.localファイルは既に存在します
)

cd ..

echo.
echo ========================================
echo [3/4] データディレクトリの作成
echo ========================================
echo.

REM データディレクトリの作成
if not exist backend\data (
    mkdir backend\data
    echo [OK] backend\dataディレクトリを作成しました
) else (
    echo [スキップ] backend\dataディレクトリは既に存在します
)

if not exist backend\data\favorites.json (
    echo [] > backend\data\favorites.json
    echo [OK] favorites.jsonを作成しました
) else (
    echo [スキップ] favorites.jsonは既に存在します
)

if not exist backend\data\portfolios.json (
    echo [] > backend\data\portfolios.json
    echo [OK] portfolios.jsonを作成しました
) else (
    echo [スキップ] portfolios.jsonは既に存在します
)

if not exist backend\data\settings.json (
    echo {"risk_free_rate":0.04478,"volatility_period":20,"binomial_steps":100,"theme":"light"} > backend\data\settings.json
    echo [OK] settings.jsonを作成しました
) else (
    echo [スキップ] settings.jsonは既に存在します
)

echo.
echo ========================================
echo [4/4] セットアップ完了！
echo ========================================
echo.
echo すべてのセットアップが完了しました！
echo.
echo 次のステップ:
echo 1. start.bat を実行してアプリを起動
echo 2. ブラウザで http://localhost:3000 にアクセス
echo.
echo 詳しい使い方は README.md をご覧ください
echo.
echo ========================================
pause
