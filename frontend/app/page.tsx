'use client';

import Link from 'next/link';
import { useTickerList } from '@/hooks/useTickerList';

export default function Home() {
  const { data, isLoading, error } = useTickerList({
    source: 'popular',
    limit: 5,
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-white dark:bg-gray-900">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-bold mb-4 dark:text-white">
          📊 Option Analyzer Pro
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          米国株式オプションの理論価格分析ツール
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="font-bold mb-2 dark:text-white">最新技術スタック</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Next.js 15 + FastAPI + TypeScript
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl mb-2">📈</div>
            <h3 className="font-bold mb-2 dark:text-white">理論価格計算</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Black-Scholes & Binomial Tree
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="font-bold mb-2 dark:text-white">洗練されたUI</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              shadcn/ui + Tailwind CSS
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 dark:text-white">人気銘柄</h2>
          {isLoading && <p className="text-gray-500 dark:text-gray-400">読み込み中...</p>}
          {error && (
            <p className="text-red-500 dark:text-red-400">
              エラーが発生しました。バックエンドが起動しているか確認してください。
            </p>
          )}
          {data && (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {data.data.map((ticker) => (
                <div
                  key={ticker.ticker}
                  className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition"
                >
                  <div className="font-bold text-lg dark:text-white">{ticker.ticker}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 truncate">
                    {ticker.name}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Link
            href="/analyze"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            分析を始める
          </Link>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>バックエンドAPI: http://localhost:8000</p>
            <p>
              <a
                href="http://localhost:8000/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                APIドキュメント
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
