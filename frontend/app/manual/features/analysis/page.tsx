import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AnalysisFeaturePage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        🔍 オプション分析機能
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        単一銘柄のオプションを詳細に分析する機能です。理論価格計算、ギリシャ指標、チャート表示など、包括的な分析ツールを提供します。
      </p>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <p className="text-blue-900 dark:text-blue-300 font-semibold mb-2">
          📍 アクセス方法
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-3">
          ヘッダーメニューの「<strong>分析</strong>」をクリック、または以下のボタンから
        </p>
        <Link href="/analyze">
          <Button>分析ページを開く</Button>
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
              <CardTitle>ステップ1: 銘柄を検索・選択</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                検索ボックスにティッカーシンボル（例: AAPL）または会社名（例: Apple）を入力します。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">検索のコツ:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• ティッカーシンボルは大文字・小文字どちらでもOK</li>
                  <li>• 会社名の一部でも検索可能（例: "micro" → Microsoft）</li>
                  <li>• S&P 500、NASDAQ銘柄を中心に検索できます</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ステップ2: 満期日を選択</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                プルダウンメニューから分析したい満期日を選びます。
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded">
                <p className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                  満期日の選び方:
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• <strong>短期（1〜2週間）</strong>: デイトレード向け、Theta大きい</li>
                  <li>• <strong>中期（1〜3ヶ月）</strong>: バランス良好、初心者向け</li>
                  <li>• <strong>長期（6ヶ月以上）</strong>: 長期保有向け、時間的余裕あり</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ステップ3: コール/プットを選択</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                ボタンで「Call」または「Put」を切り替えます。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded">
                  <p className="font-semibold text-blue-700 dark:text-blue-300">Call（コール）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">株価上昇で利益</p>
                </div>
                <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded">
                  <p className="font-semibold text-red-700 dark:text-red-300">Put（プット）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">株価下落で利益</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 表示される情報 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📊 表示される情報
        </h2>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle>オプション一覧テーブル</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                全ての行使価格のオプションが一覧表示されます。
              </p>
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">表示項目:</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                  <div className="text-gray-600 dark:text-gray-300">• 行使価格</div>
                  <div className="text-gray-600 dark:text-gray-300">• 市場価格</div>
                  <div className="text-gray-600 dark:text-gray-300">• 理論価格</div>
                  <div className="text-gray-600 dark:text-gray-300">• 差額</div>
                  <div className="text-gray-600 dark:text-gray-300">• 理論比率</div>
                  <div className="text-gray-600 dark:text-gray-300">• Delta</div>
                  <div className="text-gray-600 dark:text-gray-300">• Gamma</div>
                  <div className="text-gray-600 dark:text-gray-300">• Theta</div>
                  <div className="text-gray-600 dark:text-gray-300">• Vega</div>
                  <div className="text-gray-600 dark:text-gray-300">• 出来高</div>
                  <div className="text-gray-600 dark:text-gray-300">• 建玉</div>
                  <div className="text-gray-600 dark:text-gray-300">• IV</div>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded mt-4">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
                  ✨ ソート機能
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  列ヘッダーをクリックすると、その列でソートできます。
                  理論比率や差額でソートして、割安なオプションを素早く見つけられます。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle>Put/Call Ratio（PCR）</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                プットとコールの出来高比率。市場のセンチメント（心理）を示します。
              </p>
              <div className="space-y-3">
                <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded">
                  <p className="text-sm"><strong>PCR &gt; 1.0</strong> → プットが多い → 弱気相場の可能性</p>
                </div>
                <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded">
                  <p className="text-sm"><strong>PCR &lt; 1.0</strong> → コールが多い → 強気相場の可能性</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle>4つのチャート</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="bg-white dark:bg-gray-800 p-3 rounded">
                  <p className="font-semibold dark:text-white">1. 価格比較チャート</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    市場価格と理論価格を棒グラフで比較
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded">
                  <p className="font-semibold dark:text-white">2. IVスマイルチャート</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    インプライドボラティリティの分布を表示
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded">
                  <p className="font-semibold dark:text-white">3. 出来高比較チャート</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    出来高と建玉を行使価格ごとに表示
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-3 rounded">
                  <p className="font-semibold dark:text-white">4. 散布図</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    出来高と理論比率の関係を可視化
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
                詳しくは<Link href="/manual/reading-results" className="text-blue-600 dark:text-blue-400 hover:underline">「結果の見方」</Link>を参照
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 便利な機能 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          ⚡ 便利な機能
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">⭐ お気に入りに追加</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                よく見る銘柄を保存して、次回から素早くアクセスできます。
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded text-sm">
                銘柄選択後、「⭐ お気に入りに追加」ボタンをクリック
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📥 CSVエクスポート</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                全てのオプションデータをCSV形式でダウンロードできます。
              </p>
              <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded text-sm">
                Excel等で詳細分析したい時に便利です
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 活用シーン */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          💼 活用シーン
        </h2>

        <div className="space-y-4">
          <Card>
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle>シーン1: 割安オプションを探す</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>1. 理論比率の列ヘッダーをクリックしてソート</li>
                <li>2. 110%以上のオプションを探す</li>
                <li>3. 出来高が100以上あることを確認</li>
                <li>4. チャートで全体像を確認</li>
                <li>5. ギリシャ指標でリスクを評価</li>
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle>シーン2: 決算前の分析</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• IVスマイルチャートで市場の期待を確認</li>
                <li>• 決算直後の満期日を選択</li>
                <li>• Vegaが高いオプションはIV変化の影響大</li>
                <li>• Put/Call Ratioで市場センチメントを把握</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle>シーン3: リスク管理</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>• Thetaで時間減衰リスクを確認</li>
                <li>• Deltaで株価変動の影響を評価</li>
                <li>• Vegaでボラティリティリスクをチェック</li>
                <li>• Gammaでリスクの変化を予測</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">🎯 次のステップ</h2>
        <p className="mb-6">
          分析機能の使い方がわかったら、実際に試してみましょう。
          複数銘柄を比較したい場合は、比較機能もおすすめです。
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/analyze">
            <Button variant="secondary" size="lg">
              📊 分析を始める
            </Button>
          </Link>
          <Link href="/manual/features/comparison">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              📈 比較機能を見る
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
