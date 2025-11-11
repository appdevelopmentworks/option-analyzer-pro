import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function WhyThisAppPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        💡 このアプリでできること
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        Option Analyzer Proは、オプション取引で賢く利益を狙うための強力なツールです。
      </p>

      {/* メインの価値提案 */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white mb-8 border-0">
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-4 text-white">
            🎯 このアプリの最大の強み
          </h2>
          <p className="text-lg mb-4">
            オプションの<strong>「理論価格」と「市場価格」を一瞬で比較</strong>できます。
          </p>
          <p className="text-white/90">
            これにより、市場で<strong>「割安」または「割高」なオプションを素早く発見</strong>し、
            有利な取引のチャンスを逃しません。
          </p>
        </CardContent>
      </Card>

      {/* 主な機能 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          ⚙️ 主な機能
        </h2>

        <div className="space-y-6">
          {/* 機能1: 理論価格計算 */}
          <Card className="border-2 border-blue-200 dark:border-blue-800">
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle className="text-2xl text-blue-700 dark:text-blue-300">
                1️⃣ 理論価格の自動計算
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-4 dark:text-gray-300">
                <strong>Black-Scholesモデル</strong>と<strong>二項ツリーモデル</strong>という2つの有名な数学モデルを使って、
                オプションの適正価格を自動計算します。
              </p>

              <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
                <p className="font-semibold mb-2 dark:text-white">こんなことがわかります:</p>
                <ul className="space-y-2 text-sm dark:text-gray-300">
                  <li>✅ 市場価格が割安か割高か</li>
                  <li>✅ 理論価格との差額（ドル表示）</li>
                  <li>✅ 理論価格比率（パーセント表示）</li>
                </ul>
              </div>

              <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300">
                  💡 実践例
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                  市場価格が$5.00、理論価格が$6.00の場合 → <strong>割安の可能性！</strong>
                  このオプションを買えば、理論的には$1.00の利益が期待できます。
                </p>
              </div>
            </CardContent>
          </Card>

          {/* 機能2: ギリシャ指標 */}
          <Card className="border-2 border-purple-200 dark:border-purple-800">
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle className="text-2xl text-purple-700 dark:text-purple-300">
                2️⃣ ギリシャ指標（Greeks）の表示
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-4 dark:text-gray-300">
                オプション取引のリスク管理に欠かせない5つの指標を自動計算して表示します。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded">
                  <p className="font-semibold text-blue-700 dark:text-blue-300">Delta（デルタ）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    株価が$1動いた時のオプション価格の変化
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/30 p-3 rounded">
                  <p className="font-semibold text-purple-700 dark:text-purple-300">Gamma（ガンマ）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Deltaの変化率（加速度）
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/30 p-3 rounded">
                  <p className="font-semibold text-red-700 dark:text-red-300">Theta（シータ）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    1日経過するごとのオプション価値の減少
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded">
                  <p className="font-semibold text-green-700 dark:text-green-300">Vega（ベガ）</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    ボラティリティ1%変化時の価格変化
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 italic">
                💡 詳しくは「<Link href="/manual/basics/greeks" className="text-blue-600 dark:text-blue-400 hover:underline">ギリシャ指標とは？</Link>」をご覧ください
              </p>
            </CardContent>
          </Card>

          {/* 機能3: データ可視化 */}
          <Card className="border-2 border-green-200 dark:border-green-800">
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle className="text-2xl text-green-700 dark:text-green-300">
                3️⃣ わかりやすいチャート表示
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-4 dark:text-gray-300">
                複雑なデータを直感的に理解できるよう、4種類のチャートで可視化します。
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded">
                  <span className="text-2xl">📊</span>
                  <div>
                    <p className="font-semibold dark:text-white">価格比較チャート</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      市場価格と理論価格を棒グラフで比較。割安・割高が一目瞭然。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded">
                  <span className="text-2xl">📈</span>
                  <div>
                    <p className="font-semibold dark:text-white">IVスマイルチャート</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      インプライドボラティリティの分布を表示。市場の期待を読み取れます。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded">
                  <span className="text-2xl">📉</span>
                  <div>
                    <p className="font-semibold dark:text-white">出来高比較チャート</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      取引量が多いオプションを発見。流動性の確認に便利。
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white dark:bg-gray-800 p-3 rounded">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <p className="font-semibold dark:text-white">散布図</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      出来高と理論価格比率の関係を可視化。注目銘柄を発見。
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 機能4: 複数銘柄比較 */}
          <Card className="border-2 border-yellow-200 dark:border-yellow-800">
            <CardHeader className="bg-yellow-50 dark:bg-yellow-900/30">
              <CardTitle className="text-2xl text-yellow-700 dark:text-yellow-300">
                4️⃣ 複数銘柄の同時比較
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-4 dark:text-gray-300">
                最大5銘柄のオプションを同時に比較できます。
              </p>

              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded border-l-4 border-yellow-500">
                <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
                  こんな使い方ができます:
                </p>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <li>✅ 同じセクターの競合企業を比較</li>
                  <li>✅ GAFAM（Google, Apple, Facebook, Amazon, Microsoft）を一括分析</li>
                  <li>✅ どの銘柄のオプションが最も割安かを比較</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* 機能5: ポートフォリオ管理 */}
          <Card className="border-2 border-pink-200 dark:border-pink-800">
            <CardHeader className="bg-pink-50 dark:bg-pink-900/30">
              <CardTitle className="text-2xl text-pink-700 dark:text-pink-300">
                5️⃣ ポートフォリオ管理
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="mb-4 dark:text-gray-300">
                複数のオプションポジションをまとめて管理。損益とリスクを一元管理できます。
              </p>

              <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
                <p className="font-semibold mb-2 dark:text-white">自動計算される項目:</p>
                <ul className="space-y-2 text-sm dark:text-gray-300">
                  <li>✅ ポジションごとの未実現損益（P&L）</li>
                  <li>✅ ポートフォリオ全体のギリシャ指標（合計）</li>
                  <li>✅ 現在価格の自動更新</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* こんな人におすすめ */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          👥 こんな人におすすめ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-blue-50 dark:bg-blue-900/20">
            <CardContent className="pt-6">
              <p className="text-3xl mb-2">🔰</p>
              <p className="font-semibold mb-2 dark:text-white">オプション取引の初心者</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                理論価格を見ながら、割安・割高を学べます。ギリシャ指標も自動計算されるので、リスク管理の勉強に最適。
              </p>
            </CardContent>
          </Card>

          <Card className="bg-green-50 dark:bg-green-900/20">
            <CardContent className="pt-6">
              <p className="text-3xl mb-2">📈</p>
              <p className="font-semibold mb-2 dark:text-white">デイトレーダー</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                割安なオプションを素早く発見。複数銘柄を同時比較して、最適な取引機会を見つけられます。
              </p>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 dark:bg-purple-900/20">
            <CardContent className="pt-6">
              <p className="text-3xl mb-2">💼</p>
              <p className="font-semibold mb-2 dark:text-white">長期投資家</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                ポートフォリオ管理機能で複数のポジションを追跡。リスク（ギリシャ指標）を把握して安全に運用。
              </p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 dark:bg-yellow-900/20">
            <CardContent className="pt-6">
              <p className="text-3xl mb-2">🎓</p>
              <p className="font-semibold mb-2 dark:text-white">学習中の方</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                理論価格とギリシャ指標がリアルタイムで計算されるので、教科書の知識を実践で確認できます。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 注意事項 */}
      <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 mb-12">
        <CardHeader>
          <CardTitle className="text-red-700 dark:text-red-300">
            ⚠️ 重要な注意事項
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li>
              ✋ このアプリは<strong>分析補助ツール</strong>です。実際の投資判断は自己責任で行ってください。
            </li>
            <li>
              ⏱️ データはYahoo Finance APIから取得しており、約<strong>15分の遅延</strong>があります。
            </li>
            <li>
              📊 理論価格はあくまで「モデル上の価格」であり、必ずしも実際の適正価格と一致するとは限りません。
            </li>
            <li>
              💰 取引コストや税金は考慮されていません。実際の取引では手数料等を含めて判断してください。
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">🚀 さあ、始めましょう！</h2>
        <p className="mb-6">
          このアプリの可能性がわかったら、さっそく使ってみましょう。
          クイックスタートガイドで、最初の分析を始められます。
        </p>
        <div className="flex gap-4">
          <Link href="/manual/getting-started">
            <Button variant="secondary" size="lg">
              ⚡ クイックスタート
            </Button>
          </Link>
          <Link href="/analyze">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              📊 今すぐ分析を始める
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
