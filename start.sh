#!/bin/bash

echo "========================================"
echo "Option Analyzer Pro - 起動中..."
echo "========================================"
echo ""

# バックエンドを起動
echo "[1/2] バックエンドを起動しています..."
cd backend
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# フロントエンドを起動（少し待つ）
sleep 3
echo ""
echo "[2/2] フロントエンドを起動しています..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "========================================"
echo "起動完了！"
echo "========================================"
echo ""
echo "バックエンド: http://localhost:8000"
echo "フロントエンド: http://localhost:3000"
echo "API ドキュメント: http://localhost:8000/docs"
echo ""
echo "終了するには Ctrl+C を押してください"
echo ""

# Ctrl+C で両方のプロセスを終了
trap "echo ''; echo 'アプリケーションを終了しています...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT

# 待機
wait
