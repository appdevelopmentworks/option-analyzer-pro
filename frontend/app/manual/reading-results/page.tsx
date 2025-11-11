import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReadingResultsPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        📊 結果の見方
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        オプション分析結果の各項目の意味と、効果的な見方を詳しく解説します。
      </p>

      {/* オプション一覧テーブル */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📋 オプション一覧テーブル
        </h2>

        <Card className="mb-6">
          <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
            <CardTitle>テーブルの基本機能</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>✅ 列ヘッダーをクリックすると、その列でソート（並べ替え）できます</li>
              <li>✅ 再度クリックすると、昇順⇔降順が切り替わります</li>
              <li>✅ ソート中の列には矢印アイコン（↑ ↓）が表示されます</li>
              <li>✅ 黄色の背景はイン・ザ・マネー（ITM）のオプション</li>
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">行使価格（Strike Price）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                オプションの権利を行使する時の価格。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                <p className="text-sm font-semibold mb-2 dark:text-white">見方のポイント:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• <strong>現在株価より低い</strong> → コールはITM（価値あり）</li>
                  <li>• <strong>現在株価より高い</strong> → コールはOTM（価値が低い）</li>
                  <li>• <strong>現在株価に近い</strong> → ATM（最も取引が活発）</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">市場価格（Market Price）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                実際の市場で取引されている価格（最終取引価格）。
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-500">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  💡 この価格で実際に買うことができます（手数料別途）
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">理論価格（Theoretical Price）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                Black-Scholesモデルまたは二項ツリーモデルで計算した適正価格。
              </p>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded">
                <p className="text-sm font-semibold mb-2 text-yellow-800 dark:text-yellow-300">
                  重要: 理論価格の意味
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  市場価格と理論価格の差が、アービトラージ（裁定取引）の機会を示します。
                  差が大きいほど、割安・割高の可能性が高くなります。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle className="text-lg text-green-700 dark:text-green-300">
                差額（Price Difference）★ 最重要
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                <strong>市場価格 - 理論価格</strong> の差額。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                  <p className="font-bold text-green-700 dark:text-green-300 mb-2">
                    緑色（マイナス）
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    市場価格 ＜ 理論価格<br/>
                    <strong>= 割安の可能性！</strong>
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    例: -$1.50 → 理論価格より$1.50安く買える
                  </p>
                </div>

                <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded border-l-4 border-red-500">
                  <p className="font-bold text-red-700 dark:text-red-300 mb-2">
                    赤色（プラス）
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    市場価格 ＞ 理論価格<br/>
                    <strong>= 割高の可能性</strong>
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    例: +$1.00 → 理論価格より$1.00高い
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-500">
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle className="text-lg text-purple-700 dark:text-purple-300">
                理論比率（Theoretical Ratio）★ 最重要
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                <strong>（理論価格 / 市場価格）× 100</strong>
              </p>

              <div className="space-y-3">
                <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                  <p className="font-bold text-green-700 dark:text-green-300 mb-2">
                    100%以上（緑色）
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    理論価格 ＞ 市場価格 = <strong>割安の可能性！</strong>
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    例: 120% = 理論価格が市場価格の1.2倍 = 20%割安
                  </p>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded">
                  <p className="font-bold text-gray-700 dark:text-gray-300 mb-2">
                    100%未満
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    理論価格 ＜ 市場価格 = 割高の可能性
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    例: 85% = 理論価格が市場価格の0.85倍 = 15%割高
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded mt-4">
                <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
                  💡 実践的な使い方
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  理論比率でソートして、<strong>110%以上のオプション</strong>を探すのがおすすめ。
                  ただし、出来高が少ない場合は流動性に注意してください。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">ギリシャ指標（Greeks）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                オプションのリスクを測る指標。詳細は<a href="/manual/basics/greeks" className="text-blue-600 dark:text-blue-400 hover:underline">「ギリシャ指標とは？」</a>を参照。
              </p>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded">
                  <p className="font-semibold text-blue-700 dark:text-blue-300">Delta</p>
                  <p className="text-gray-600 dark:text-gray-300">株価$1変化時の価格変化</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/30 p-3 rounded">
                  <p className="font-semibold text-purple-700 dark:text-purple-300">Gamma</p>
                  <p className="text-gray-600 dark:text-gray-300">Deltaの変化率</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/30 p-3 rounded">
                  <p className="font-semibold text-red-700 dark:text-red-300">Theta</p>
                  <p className="text-gray-600 dark:text-gray-300">1日ごとの価値減少</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded">
                  <p className="font-semibold text-green-700 dark:text-green-300">Vega</p>
                  <p className="text-gray-600 dark:text-gray-300">IV 1%変化時の影響</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">出来高（Volume）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                その日に取引された契約数。流動性の指標。
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-500">
                <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
                  💡 出来高が重要な理由
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• <strong>出来高が多い</strong> → すぐに売買できる（流動性が高い）</li>
                  <li>• <strong>出来高が少ない</strong> → 売りたい時に売れない可能性</li>
                  <li>• 目安: 最低でも100以上の出来高があるオプションを選ぶ</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">建玉（Open Interest）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                現在保有されているオプション契約の総数。
              </p>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  出来高は「その日の取引量」、建玉は「今持っている人の数」。
                  建玉が多いほど、そのオプションは人気があり、流動性も高い傾向があります。
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">IV（インプライドボラティリティ）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                市場が予想する将来の価格変動の大きさ。
              </p>
              <div className="space-y-3">
                <div className="bg-red-50 dark:bg-red-900/30 p-3 rounded">
                  <p className="text-sm"><strong>IV が高い</strong> → 大きな価格変動を予想 → オプション価格が高い</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded">
                  <p className="text-sm"><strong>IV が低い</strong> → 価格変動が小さいと予想 → オプション価格が安い</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                詳しくは<a href="/manual/basics/iv" className="text-blue-600 dark:text-blue-400 hover:underline">「インプライドボラティリティ」</a>を参照
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* チャートの見方 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📈 4つのチャートの見方
        </h2>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle>1. 価格比較チャート</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                市場価格（青）と理論価格（緑）を棒グラフで比較。
              </p>
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">見るべきポイント:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>✅ <strong>緑の棒が青より高い</strong> → 割安の可能性</li>
                  <li>✅ <strong>2つの棒の差が大きい</strong> → アービトラージの機会</li>
                  <li>✅ 出来高が多く、差が大きいオプションに注目</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
              <CardTitle>2. IVスマイルチャート</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                行使価格ごとのインプライドボラティリティ（IV）を表示。
              </p>
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">典型的なパターン:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• <strong>U字型（スマイル）</strong> → 通常の市場状態</li>
                  <li>• <strong>OTMのIVが高い</strong> → 大きな価格変動を予想</li>
                  <li>• <strong>急激な上昇</strong> → 市場の不安が高まっている</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle>3. 出来高比較チャート</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                出来高（青）と建玉（緑）を行使価格ごとに表示。
              </p>
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">活用方法:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>✅ <strong>出来高が突出している</strong> → 注目されているオプション</li>
                  <li>✅ <strong>黄色の棒（ITM）</strong> → 価値があるオプション</li>
                  <li>✅ 流動性が高いオプションを選ぶ目安</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-red-50 dark:bg-red-900/30">
              <CardTitle>4. 散布図（出来高 vs 理論比率）</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                出来高と理論価格比率の関係を可視化。
              </p>
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">理想的なオプション:</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>✅ <strong>右上のエリア</strong> → 出来高が多く、理論比率も高い（狙い目！）</li>
                  <li>⚠️ <strong>左上のエリア</strong> → 理論比率は高いが出来高が少ない（流動性注意）</li>
                  <li>❌ <strong>下側のエリア</strong> → 理論比率が低い（割高の可能性）</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 実践的な分析の流れ */}
      <Card className="bg-gradient-to-r from-green-500 to-teal-600 text-white">
        <CardHeader>
          <CardTitle className="text-white">🎯 実践的な分析の流れ</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            <li>
              <strong>1. 理論比率でソート</strong> → 110%以上のオプションを探す
            </li>
            <li>
              <strong>2. 出来高を確認</strong> → 最低100以上、できれば1,000以上
            </li>
            <li>
              <strong>3. 差額を確認</strong> → 緑色（マイナス）で金額が大きいものに注目
            </li>
            <li>
              <strong>4. チャートで全体像を把握</strong> → 他のオプションと比較
            </li>
            <li>
              <strong>5. ギリシャ指標でリスク確認</strong> → Theta（時間減衰）に注意
            </li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
