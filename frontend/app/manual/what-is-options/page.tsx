import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function WhatIsOptionsPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        📖 オプション取引とは？
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        オプション取引の基本を、わかりやすく解説します。初心者の方でも安心して読み進められます。
      </p>

      {/* オプションとは */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">
          🎯 オプションとは？
        </h2>
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 mb-6">
          <CardContent className="pt-6">
            <p className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-2">
              簡単に言うと...
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              オプションとは、<strong>「将来のある日に、決めた価格で株を買う（または売る）権利」</strong>のことです。
              株そのものではなく、「権利」を売買します。
            </p>
          </CardContent>
        </Card>

        <h3 className="text-2xl font-bold mb-3 dark:text-white">
          🍎 例え話：りんごで理解するオプション
        </h3>
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg mb-6">
          <p className="mb-4 dark:text-gray-300">
            今、りんごが<strong>1個100円</strong>で売られています。
          </p>
          <p className="mb-4 dark:text-gray-300">
            あなたは「1ヶ月後にりんごの値段が上がるかもしれない」と思いました。
            そこで、<strong>「1ヶ月後に100円でりんごを買える権利」</strong>を10円で購入しました。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
              <p className="font-bold text-green-800 dark:text-green-300 mb-2">
                📈 値上がりした場合（150円になった）
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                権利を使って100円で買い、150円で売る → <strong>40円の利益</strong>（150 - 100 - 10）
              </p>
            </div>

            <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded border-l-4 border-red-500">
              <p className="font-bold text-red-800 dark:text-red-300 mb-2">
                📉 値下がりした場合（80円になった）
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                権利を使わない → <strong>10円の損失</strong>（権利代のみ）
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 italic">
            💡 ポイント: 株を直接買うより少ない資金で大きな利益を狙えますが、権利代が無駄になるリスクもあります。
          </p>
        </div>
      </section>

      {/* コールとプット */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">
          🔄 2種類のオプション
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="border-blue-500 border-2">
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle className="text-blue-700 dark:text-blue-300">
                📞 コールオプション（Call）
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="font-semibold mb-2 dark:text-white">
                「買う権利」
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                決めた価格で株を<strong>買える</strong>権利。株価の上昇で利益が出ます。
              </p>
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded">
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                  こんな時に使う:
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  株価が上がると予想するとき
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-500 border-2">
            <CardHeader className="bg-red-50 dark:bg-red-900/30">
              <CardTitle className="text-red-700 dark:text-red-300">
                📉 プットオプション（Put）
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="font-semibold mb-2 dark:text-white">
                「売る権利」
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                決めた価格で株を<strong>売れる</strong>権利。株価の下落で利益が出ます。
              </p>
              <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded">
                <p className="text-sm font-semibold text-red-900 dark:text-red-300 mb-1">
                  こんな時に使う:
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  株価が下がると予想するとき
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 重要な用語 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">
          📝 覚えておきたい用語
        </h2>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">行使価格（ストライクプライス）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                オプションの権利を使う時の、あらかじめ決められた価格。
                例：「100円で買える権利」の場合、行使価格は100円。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">満期日（限月）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                オプションの権利が使える最終日。この日を過ぎると権利は消滅します。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">プレミアム（オプション価格）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                オプションの権利を買うために支払う代金。例え話での「10円」の部分。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">イン・ザ・マネー（ITM）/ アウト・オブ・ザ・マネー（OTM）</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                <strong>ITM:</strong> 今すぐ権利を使えば利益が出る状態（例：株価120円、行使価格100円のコール）
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>OTM:</strong> 今すぐ権利を使っても利益が出ない状態（例：株価80円、行使価格100円のコール）
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* なぜ理論価格が重要か */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">
          💎 なぜ「理論価格」が重要なのか？
        </h2>

        <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
          <CardContent className="pt-6">
            <p className="mb-4 dark:text-gray-300">
              市場で取引されているオプションには「市場価格」があります。
              しかし、この価格が必ずしも適正とは限りません。
            </p>
            <p className="mb-4 dark:text-gray-300">
              <strong>理論価格</strong>とは、数学的なモデル（Black-Scholesモデルなど）を使って計算した「適正な価格」のこと。
            </p>
            <div className="bg-white dark:bg-gray-800 p-4 rounded mt-4">
              <p className="font-semibold mb-2 text-green-700 dark:text-green-400">
                ✅ 市場価格 ＜ 理論価格 の場合
              </p>
              <p className="text-sm mb-4 dark:text-gray-300">
                → オプションが割安の可能性。買い時かもしれません。
              </p>

              <p className="font-semibold mb-2 text-red-700 dark:text-red-400">
                ❌ 市場価格 ＞ 理論価格 の場合
              </p>
              <p className="text-sm dark:text-gray-300">
                → オプションが割高の可能性。慎重に判断すべきです。
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-8 rounded-lg mt-12">
        <h2 className="text-2xl font-bold mb-4">🎉 オプションの基本は理解できましたか？</h2>
        <p className="mb-6">
          次は、このアプリでどんなことができるのかを見てみましょう。
          すぐに使い始めたい方は、クイックスタートへどうぞ。
        </p>
        <div className="flex gap-4">
          <Link href="/manual/why-this-app">
            <Button variant="secondary" size="lg">
              💡 このアプリでできること
            </Button>
          </Link>
          <Link href="/manual/getting-started">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              🚀 クイックスタートへ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
