import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function GlossaryPage() {
  const terms = [
    {
      category: 'オプションの基本',
      items: [
        { term: 'オプション（Option）', definition: '将来のある日に、決めた価格で株を買う（または売る）権利。株そのものではなく「権利」を売買する金融商品。' },
        { term: 'コールオプション（Call Option）', definition: '決めた価格で株を「買える」権利。株価の上昇で利益が出る。' },
        { term: 'プットオプション（Put Option）', definition: '決めた価格で株を「売れる」権利。株価の下落で利益が出る。' },
        { term: '行使価格（Strike Price）', definition: 'オプションの権利を使う時の、あらかじめ決められた価格。ストライクプライスとも呼ばれる。' },
        { term: '満期日（Expiration Date）', definition: 'オプションの権利が使える最終日。限月（げんげつ）とも呼ばれる。この日を過ぎると権利は消滅する。' },
        { term: 'プレミアム（Premium）', definition: 'オプションの権利を買うために支払う代金。オプション価格のこと。' },
      ],
    },
    {
      category: 'オプションの状態',
      items: [
        { term: 'イン・ザ・マネー（ITM）', definition: '今すぐ権利を使えば利益が出る状態。例: 株価$120、行使価格$100のコール。' },
        { term: 'アット・ザ・マネー（ATM）', definition: '行使価格が現在の株価とほぼ同じ状態。最も取引が活発。' },
        { term: 'アウト・オブ・ザ・マネー（OTM）', definition: '今すぐ権利を使っても利益が出ない状態。例: 株価$80、行使価格$100のコール。' },
        { term: '本質的価値（Intrinsic Value）', definition: '今すぐ権利を使った場合の利益。ITMオプションのみが持つ価値。' },
        { term: '時間的価値（Time Value）', definition: '満期までの時間に基づく価値。満期が遠いほど大きい。' },
      ],
    },
    {
      category: '価格とモデル',
      items: [
        { term: '市場価格（Market Price）', definition: '実際の市場で取引されている価格。最終取引価格（Last Price）のこと。' },
        { term: '理論価格（Theoretical Price）', definition: 'Black-Scholesモデルなどの数学的モデルで計算した適正価格。' },
        { term: 'Black-Scholesモデル', definition: 'ヨーロピアンオプションの理論価格を計算する有名な数学モデル。1973年にBlackとScholesが発表。' },
        { term: '二項ツリーモデル', definition: 'アメリカンオプションの理論価格を計算するモデル。株価の上昇・下落を樹形図で表現。' },
        { term: '理論比率（Theoretical Ratio）', definition: '（理論価格 / 市場価格）× 100。100%以上なら割安の可能性。' },
        { term: '差額（Price Difference）', definition: '市場価格 - 理論価格。マイナスなら割安、プラスなら割高の可能性。' },
      ],
    },
    {
      category: 'ギリシャ指標',
      items: [
        { term: 'Delta（デルタ）', definition: '株価が$1動いた時のオプション価格の変化。0〜1（コール）、-1〜0（プット）の範囲。' },
        { term: 'Gamma（ガンマ）', definition: '株価が$1動いた時のDeltaの変化。Deltaの変化率を示す。ATMで最大。' },
        { term: 'Theta（シータ）', definition: '1日経過するごとのオプション価値の減少。常にマイナス。時間減衰（タイムディケイ）を示す。' },
        { term: 'Vega（ベガ）', definition: 'インプライドボラティリティが1%変化した時の価格変化。長期オプションほど大きい。' },
        { term: 'Rho（ロー）', definition: '無リスク金利が1%変化した時の価格変化。通常は影響が小さい。' },
      ],
    },
    {
      category: 'ボラティリティ',
      items: [
        { term: 'ボラティリティ（Volatility）', definition: '価格変動の大きさ。ボラティリティが高いほど価格の上下動が激しい。' },
        { term: 'ヒストリカルボラティリティ（HV）', definition: '過去の株価から計算した実際のボラティリティ。統計的ボラティリティとも呼ばれる。' },
        { term: 'インプライドボラティリティ（IV）', definition: '市場価格から逆算した、市場が予想する将来のボラティリティ。' },
        { term: 'IVスマイル', definition: '行使価格ごとのIVをグラフにした時のU字型の曲線。市場の期待を表す。' },
        { term: 'IVクラッシュ', definition: '決算発表後などにIVが急低下する現象。オプション価格も急落する。' },
      ],
    },
    {
      category: '取引と流動性',
      items: [
        { term: '出来高（Volume）', definition: 'その日に取引された契約数。流動性の指標。' },
        { term: '建玉（Open Interest）', definition: '現在保有されているオプション契約の総数。市場の関心度を示す。' },
        { term: '流動性（Liquidity）', definition: '売買のしやすさ。出来高や建玉が多いほど流動性が高い。' },
        { term: 'ビッド（Bid）', definition: '買い注文の最高価格。この価格で売れる。' },
        { term: 'アスク（Ask）', definition: '売り注文の最低価格。この価格で買える。' },
        { term: 'スプレッド（Spread）', definition: 'アスクとビッドの差。スプレッドが小さいほど取引コストが低い。' },
      ],
    },
    {
      category: '指標とレシオ',
      items: [
        { term: 'Put/Call Ratio（PCR）', definition: 'プットの出来高 ÷ コールの出来高。市場のセンチメント（心理）を示す指標。' },
        { term: 'リスクフリーレート', definition: '無リスク金利。米国債の利回りが使われることが多い。理論価格計算に使用。' },
        { term: 'デルタヘッジ', definition: 'オプションのDeltaを相殺するように株を売買すること。リスクを中立化する手法。' },
      ],
    },
    {
      category: 'その他',
      items: [
        { term: 'アメリカンオプション', definition: '満期日までいつでも権利を行使できるオプション。米国株式オプションはほとんどがこのタイプ。' },
        { term: 'ヨーロピアンオプション', definition: '満期日のみ権利を行使できるオプション。指数オプションなどで使われる。' },
        { term: 'アービトラージ', definition: '価格差を利用した裁定取引。リスクなしで利益を得る取引手法。' },
        { term: 'レバレッジ', definition: '少ない資金で大きな取引を行うこと。オプションは高いレバレッジ効果がある。' },
        { term: 'ヘッジ', definition: 'リスクを軽減するための取引。株の下落リスクをプットで軽減するなど。' },
      ],
    },
  ];

  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        📖 用語集
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        オプション取引で使われる専門用語を、わかりやすく解説します。
      </p>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <p className="text-blue-900 dark:text-blue-300 font-semibold mb-2">
          💡 使い方
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          カテゴリー別に整理されています。わからない用語があったら、ブラウザの検索機能（Ctrl+F または Cmd+F）を使うと便利です。
        </p>
      </div>

      {terms.map((category, idx) => (
        <section key={idx} className="mb-12">
          <h2 className="text-3xl font-bold mb-6 dark:text-white">
            {category.category}
          </h2>

          <div className="space-y-4">
            {category.items.map((item, termIdx) => (
              <Card key={termIdx}>
                <CardHeader className="bg-gray-50 dark:bg-gray-800/50 pb-3">
                  <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                    {item.term}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    {item.definition}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {/* さらに学ぶ */}
      <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white mt-12">
        <CardHeader>
          <CardTitle className="text-white text-2xl">📚 さらに学ぶ</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            用語の意味がわかったら、実際の使い方を学びましょう。
          </p>
          <div className="space-y-2">
            <a href="/manual/basics/greeks" className="block text-white hover:text-white/80 underline">
              → ギリシャ指標の詳しい解説
            </a>
            <a href="/manual/basics/iv" className="block text-white hover:text-white/80 underline">
              → インプライドボラティリティとは
            </a>
            <a href="/manual/basics/pricing" className="block text-white hover:text-white/80 underline">
              → 理論価格の計算方法
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
