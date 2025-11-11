import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function GreeksPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        🎓 ギリシャ指標（Greeks）とは？
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        オプションのリスクを測る5つの重要な指標を、初心者にもわかりやすく解説します。
      </p>

      {/* Greeksの重要性 */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 mb-12">
        <CardContent className="pt-6">
          <h3 className="text-xl font-bold mb-3 dark:text-white">なぜギリシャ指標が重要なのか？</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-3">
            オプションの価格は、株価だけでなく、時間の経過やボラティリティなど様々な要因で変動します。
            ギリシャ指標を理解することで、これらのリスクを数値化し、管理できます。
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 italic">
            💡 プロのトレーダーは、必ずギリシャ指標を確認してからポジションを取ります。
          </p>
        </CardContent>
      </Card>

      {/* Delta */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
            Δ
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">Delta（デルタ）</h2>
        </div>

        <Card className="border-2 border-blue-500 mb-6">
          <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
            <CardTitle>株価変動の影響</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              株価が$1動いた時、オプション価格がいくら変化するか
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
              <p className="font-semibold mb-2 dark:text-white">例:</p>
              <p className="text-gray-700 dark:text-gray-300">
                Delta = 0.5 のコールオプションの場合<br/>
                株価が$1上昇 → オプション価格は$0.50上昇<br/>
                株価が$10上昇 → オプション価格は$5上昇
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded">
                <p className="font-semibold text-blue-700 dark:text-blue-300 mb-2">コールのDelta</p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 範囲: 0 〜 1</li>
                  <li>• ITM: 0.5 〜 1</li>
                  <li>• ATM: 約0.5</li>
                  <li>• OTM: 0 〜 0.5</li>
                </ul>
              </div>

              <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded">
                <p className="font-semibold text-red-700 dark:text-red-300 mb-2">プットのDelta</p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 範囲: -1 〜 0</li>
                  <li>• ITM: -1 〜 -0.5</li>
                  <li>• ATM: 約-0.5</li>
                  <li>• OTM: -0.5 〜 0</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded mt-4 border-l-4 border-green-500">
              <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
                💡 実践的な使い方
              </p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• Delta 0.7以上 → 株価とほぼ連動（ヘッジに有効）</li>
                <li>• Delta 0.3以下 → レバレッジ効果大（ハイリスク・ハイリターン）</li>
                <li>• Delta 0.5付近 → バランスが良い（初心者向け）</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Gamma */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
            Γ
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">Gamma（ガンマ）</h2>
        </div>

        <Card className="border-2 border-purple-500">
          <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
            <CardTitle>Deltaの変化率</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              株価が$1動いた時、Deltaがいくら変化するか
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
              <p className="font-semibold mb-2 dark:text-white">例:</p>
              <p className="text-gray-700 dark:text-gray-300">
                Delta = 0.5、Gamma = 0.05 のコールの場合<br/>
                株価が$1上昇 → Delta は0.5から0.55に増加<br/>
                さらに$1上昇 → Delta は0.55から0.60に増加
              </p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded border-l-4 border-yellow-500">
              <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
                ⚠️ Gammaが大きい時の注意点
              </p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• ATMオプションはGammaが最大</li>
                <li>• 満期が近いほどGammaが大きくなる</li>
                <li>• Gamma大 = 価格変動リスクも大</li>
                <li>• 急激な利益・損失の可能性</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Theta */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-red-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
            Θ
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">Theta（シータ）</h2>
        </div>

        <Card className="border-2 border-red-500">
          <CardHeader className="bg-red-50 dark:bg-red-900/30">
            <CardTitle>時間減衰（タイムディケイ）</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              1日経過するごとに、オプション価格がいくら減少するか
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
              <p className="font-semibold mb-2 dark:text-white">例:</p>
              <p className="text-gray-700 dark:text-gray-300">
                Theta = -0.05 のオプションの場合<br/>
                1日経過 → 価格は$0.05減少<br/>
                10日経過 → 価格は約$0.50減少
              </p>
            </div>

            <div className="bg-red-50 dark:bg-red-900/30 p-4 rounded border-l-4 border-red-500">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">
                ⚠️ Thetaは常にマイナス
              </p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• オプションは時間が経つほど価値が減少</li>
                <li>• 満期が近いほどTheta大（急激に減衰）</li>
                <li>• ATMオプションはThetaが最大</li>
                <li>• 長期保有する場合は要注意</li>
              </ul>
            </div>

            <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded mt-4">
              <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">
                💡 Thetaとの付き合い方
              </p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• オプションを買う → Theta は敵（時間が価値を奪う）</li>
                <li>• オプションを売る → Theta は味方（時間が利益をもたらす）</li>
                <li>• 短期トレード → Thetaの影響は小さい</li>
                <li>• 長期保有 → Thetaの影響は大きい</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Vega */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
            ν
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">Vega（ベガ）</h2>
        </div>

        <Card className="border-2 border-green-500">
          <CardHeader className="bg-green-50 dark:bg-green-900/30">
            <CardTitle>ボラティリティの影響</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              インプライドボラティリティ（IV）が1%変化した時、価格がいくら変化するか
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
              <p className="font-semibold mb-2 dark:text-white">例:</p>
              <p className="text-gray-700 dark:text-gray-300">
                Vega = 0.20 のオプションの場合<br/>
                IV が30%から31%に上昇 → 価格は$0.20上昇<br/>
                IV が30%から35%に上昇 → 価格は$1.00上昇
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
                💡 Vegaが重要な場面
              </p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• <strong>決算前</strong>: IV上昇でオプション価格↑</li>
                <li>• <strong>決算後</strong>: IV低下でオプション価格↓（IVクラッシュ）</li>
                <li>• <strong>市場の混乱時</strong>: IV急上昇</li>
                <li>• <strong>長期オプション</strong>: Vegaが大きい</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Rho */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
            ρ
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">Rho（ロー）</h2>
        </div>

        <Card className="border-2 border-orange-500">
          <CardHeader className="bg-orange-50 dark:bg-orange-900/30">
            <CardTitle>金利の影響</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              無リスク金利が1%変化した時、価格がいくら変化するか
            </p>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                通常、Rhoの影響は小さく、短期トレードではほとんど無視できます。
                ただし、長期オプション（LEAPS）や金利変動が大きい時は注意が必要です。
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* まとめ */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-white text-2xl">📚 まとめ: ギリシャ指標一覧</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/10 p-4 rounded">
              <p className="font-bold mb-2">Delta (Δ)</p>
              <p className="text-sm">株価$1変化時の価格変化</p>
            </div>
            <div className="bg-white/10 p-4 rounded">
              <p className="font-bold mb-2">Gamma (Γ)</p>
              <p className="text-sm">Deltaの変化率</p>
            </div>
            <div className="bg-white/10 p-4 rounded">
              <p className="font-bold mb-2">Theta (Θ)</p>
              <p className="text-sm">1日ごとの価値減少</p>
            </div>
            <div className="bg-white/10 p-4 rounded">
              <p className="font-bold mb-2">Vega (ν)</p>
              <p className="text-sm">IV 1%変化時の価格変化</p>
            </div>
          </div>
          <p className="mt-6 text-sm">
            これら4つの指標（特にDelta、Theta、Vega）を理解することで、オプション取引のリスクを適切に管理できます。
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
