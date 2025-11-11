import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ComparisonFeaturePage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        📈 銘柄比較機能
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        最大5銘柄のオプションを同時に比較・分析できます。競合企業やセクター全体の動向を把握するのに便利です。
      </p>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <p className="text-blue-900 dark:text-blue-300 font-semibold mb-2">
          📍 アクセス方法
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-3">
          ヘッダーメニューの「<strong>比較</strong>」をクリック
        </p>
        <Link href="/compare">
          <Button>比較ページを開く</Button>
        </Link>
      </div>

      {/* 基本的な使い方 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📝 基本的な使い方
        </h2>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>ステップ1: 銘柄を追加（最大5つ）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                検索ボックスで銘柄を検索し、「追加」ボタンをクリックします。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">おすすめの組み合わせ:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• <strong>GAFAM</strong>: GOOGL, AAPL, META, AMZN, MSFT</li>
                  <li>• <strong>半導体</strong>: NVDA, AMD, INTC, TSM</li>
                  <li>• <strong>EV</strong>: TSLA, RIVN, LCID, F, GM</li>
                  <li>• <strong>金融</strong>: JPM, BAC, GS, MS, C</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ステップ2: 満期日を選択</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                全銘柄で共通の満期日を選択します。比較しやすいように、同じ満期日が使われます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ステップ3: コール/プットを選択</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                全銘柄で同じタイプのオプションを比較します。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 比較ビュー */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📊 比較ビュー
        </h2>

        <Card className="mb-6">
          <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
            <CardTitle>サマリーカード</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              各銘柄のサマリー情報が一目で確認できます。
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded">
              <p className="font-semibold mb-2 dark:text-white">表示内容:</p>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300">
                <div>• 現在株価</div>
                <div>• ATMオプション価格</div>
                <div>• 平均理論比率</div>
                <div>• 総出来高</div>
                <div>• Put/Call Ratio</div>
                <div>• ヒストリカルボラティリティ</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
            <CardTitle>比較チャート</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              複数銘柄を重ねて表示し、違いを可視化します。
            </p>
            <div className="space-y-3">
              <div className="bg-white dark:bg-gray-800 p-3 rounded">
                <p className="font-semibold dark:text-white">1. 理論比率比較</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  どの銘柄のオプションが最も割安かを一目で比較
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-3 rounded">
                <p className="font-semibold dark:text-white">2. IV比較</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  ボラティリティの違いを比較
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-3 rounded">
                <p className="font-semibold dark:text-white">3. 出来高比較</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  流動性の高い銘柄を発見
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 活用シーン */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          💼 活用シーン
        </h2>

        <div className="space-y-4">
          <Card>
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle>セクター分析</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                同じセクターの競合企業を比較して、相対的に割安な銘柄を見つけます。
                例: 半導体セクターでNVDA、AMD、INTCを比較
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle>ペアトレード戦略</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                相関の高い2銘柄を比較。一方のコールを買い、もう一方のプットを買うなどの戦略を検討できます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle>ボラティリティ比較</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                IVチャートで、どの銘柄のオプションがより高く評価されているかを確認。
                ボラティリティトレードの機会を探せます。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">🚀 さっそく比較してみましょう</h2>
        <p className="mb-6">
          複数銘柄を比較して、最も魅力的な投資機会を見つけましょう。
        </p>
        <div className="flex gap-4">
          <Link href="/compare">
            <Button variant="secondary" size="lg">
              📊 比較を始める
            </Button>
          </Link>
          <Link href="/manual/features/portfolio">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              💼 ポートフォリオ管理を見る
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
