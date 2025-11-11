import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ManualPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-4 dark:text-white">
          📚 Option Analyzer Pro ユーザーマニュアル
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          オプション取引が初めての方でも安心して使える、わかりやすいガイドです。
        </p>
      </div>

      {/* クイックナビゲーション */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🌟 オプション取引が初めての方
            </CardTitle>
            <CardDescription>
              オプションの基本から、このアプリの使い方まで丁寧に解説します
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/manual/what-is-options">
              <Button variant="outline" className="w-full justify-start">
                📖 オプション取引とは？
              </Button>
            </Link>
            <Link href="/manual/why-this-app">
              <Button variant="outline" className="w-full justify-start">
                💡 このアプリでできること
              </Button>
            </Link>
            <Link href="/manual/getting-started">
              <Button variant="outline" className="w-full justify-start">
                🚀 最初の分析を始める
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              ⚡ すぐに使い始めたい方
            </CardTitle>
            <CardDescription>
              基本的な使い方をマスターして、今すぐ分析を開始しましょう
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/manual/getting-started">
              <Button variant="outline" className="w-full justify-start">
                🎯 クイックスタート
              </Button>
            </Link>
            <Link href="/manual/reading-results">
              <Button variant="outline" className="w-full justify-start">
                📊 結果の見方
              </Button>
            </Link>
            <Link href="/manual/features/analysis">
              <Button variant="outline" className="w-full justify-start">
                🔍 機能詳細
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* 主な機能紹介 */}
      <div>
        <h2 className="text-2xl font-bold mb-4 dark:text-white">
          🎯 このアプリの主な機能
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📈 理論価格計算</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Black-Scholesモデルと二項ツリーモデルを使って、オプションの適正価格を自動計算。市場価格との差分から割安・割高を判断できます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 データ可視化</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                価格比較、IV スマイル、出来高分析など、複数のチャートで市場の動きを直感的に把握。初心者でもわかりやすいビジュアル表示。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💼 ポートフォリオ管理</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                複数のオプションポジションを一括管理。損益やギリシャ指標を自動集計して、リスク管理をサポートします。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* よくある質問へのリンク */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-300">
            ❓ よくある質問
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-3">
            <div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white">
                Q. オプション取引の経験がなくても使えますか？
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A. はい。このマニュアルではオプションの基礎から解説しています。まずは「オプション取引とは？」のページをご覧ください。
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white">
                Q. データはリアルタイムですか？
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A. Yahoo Finance APIを使用しており、約15分の遅延があります。重要な取引前には公式データをご確認ください。
              </p>
            </div>
            <Link href="/manual/faq">
              <Button variant="outline" className="mt-4" size="sm">
                その他のよくある質問を見る →
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">🚀 さっそく始めましょう！</h2>
        <p className="mb-6">
          オプション取引が初めての方は、まず基礎知識から。
          すぐに使いたい方は、クイックスタートガイドへどうぞ。
        </p>
        <div className="flex gap-4">
          <Link href="/manual/what-is-options">
            <Button variant="secondary" size="lg">
              📖 オプションの基礎を学ぶ
            </Button>
          </Link>
          <Link href="/manual/getting-started">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              ⚡ クイックスタート
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
