@echo off
echo ========================================
echo Option Analyzer Pro - 起動中...
echo ========================================
echo.

REM バックエンドを起動
echo [1/2] バックエンドを起動しています...
cd backend
start "Option Analyzer - Backend" cmd /k "python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
cd ..

REM フロントエンドを起動（少し待つ）
timeout /t 3 /nobreak >nul
echo.
echo [2/2] フロントエンドを起動しています...
cd frontend
start "Option Analyzer - Frontend" cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo 起動完了！
echo ========================================
echo.
echo バックエンド: http://localhost:8000
echo フロントエンド: http://localhost:3000
echo API ドキュメント: http://localhost:8000/docs
echo.
echo 終了するには、各ウィンドウで Ctrl+C を押してください
echo.
pause
