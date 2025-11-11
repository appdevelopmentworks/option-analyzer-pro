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
call venv