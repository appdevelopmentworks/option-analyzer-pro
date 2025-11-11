import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FAQPage() {
  const faqs = [
    {
      category: '🔰 基本的な使い方',
      questions: [
        {
          q: 'オプション取引が全くの初めてです。使えますか？',
          a: 'はい、大丈夫です。このマニュアルの「オプション取引とは？」のページで基礎から解説しています。また、理論価格とギリシャ指標が自動計算されるので、初心者の学習にも最適です。',
        },
        {
          q: '無料で使えますか？',
          a: 'はい、完全無料でご利用いただけます。全ての機能に制限なくアクセスできます。',
        },
        {
          q: 'ログインやユーザー登録は必要ですか？',
          a: 'いいえ、必要ありません。ブラウザを開いてすぐに使い始められます。お気に入りや設定はブラウザのローカルストレージに保存されます。',
        },
      ],
    },
    {
      category: '📊 データについて',
      questions: [
        {
          q: 'データはリアルタイムですか？',
          a: 'Yahoo Finance APIを使用しており、約15分の遅延があります。重要な取引を行う前には、必ず証券会社の公式データをご確認ください。',
        },
        {
          q: 'どの市場のデータが見られますか？',
          a: '米国市場（NYSE、NASDAQ等）のデータが利用できます。S&P 500やNASDAQ銘柄を含む、主要な米国株式のオプションを分析できます。',
        },
        {
          q: 'データが表示されない場合は？',
          a: 'Yahoo Finance APIのレート制限に達している可能性があります。15〜30分待ってから再度お試しください。それでも表示されない場合は、その銘柄のオプションデータが存在しない可能性があります。',
        },
        {
          q: 'データはどのくらいの頻度で更新されますか？',
          a: 'データは3〜10分間キャッシュされ、期限が切れると自動的に最新データを取得します。手動で更新したい場合は、ページをリロードしてください。',
        },
      ],
    },
    {
      category: '💰 理論価格について',
      questions: [
        {
          q: '理論価格とは何ですか？',
          a: 'Black-Scholesモデルまたは二項ツリーモデルという数学的なモデルを使って計算した「適正価格」のことです。市場価格と比較することで、割安・割高を判断できます。',
        },
        {
          q: '理論価格が市場価格と違います。どちらが正しいですか？',
          a: '両方とも「正しい」と言えます。理論価格はモデル上の価格、市場価格は需要と供給で決まる実際の価格です。差分が大きい場合、アービトラージ（裁定取引）の機会がある可能性があります。',
        },
        {
          q: '理論比率が100%以上とはどういう意味ですか？',
          a: '理論価格が市場価格より高いことを意味し、そのオプションが割安の可能性があります。例: 理論比率120% = 理論価格が市場価格の1.2倍 = 割安の可能性。',
        },
        {
          q: 'なぜ理論価格が計算されないオプションがあるのですか？',
          a: '市場価格がゼロ、出来高がない、またはデータが不完全な場合、理論価格を計算できません。取引が活発なオプションを選ぶことをおすすめします。',
        },
      ],
    },
    {
      category: '📈 ギリシャ指標について',
      questions: [
        {
          q: 'ギリシャ指標とは何ですか？',
          a: 'オプションのリスクを測る5つの指標（Delta、Gamma、Theta、Vega、Rho）のことです。詳しくは「ギリシャ指標とは？」のページで解説しています。',
        },
        {
          q: 'Deltaが0.5とはどういう意味ですか？',
          a: '株価が$1上昇すると、オプション価格が約$0.50上昇することを意味します。Deltaは0〜1（コール）または-1〜0（プット）の範囲です。',
        },
        {
          q: 'Thetaがマイナスなのはなぜですか？',
          a: 'Thetaは時間の経過による価値の減少を表します。マイナスは「1日経つごとに価値が減る」ことを意味します。満期が近づくほど、Thetaの影響は大きくなります。',
        },
      ],
    },
    {
      category: '⚙️ 機能について',
      questions: [
        {
          q: 'お気に入りに追加したデータはどこに保存されますか？',
          a: 'ブラウザのローカルストレージに保存されます。同じブラウザであれば、ページを閉じても保存されます。ただし、ブラウザのデータを消去すると削除されます。',
        },
        {
          q: 'CSVエクスポートで何が出力されますか？',
          a: '選択したオプションチェーン全体（行使価格、市場価格、理論価格、ギリシャ指標、出来高等）がCSV形式で出力されます。Excelで開いて詳細分析できます。',
        },
        {
          q: 'ポートフォリオ管理で何ができますか？',
          a: '複数のオプションポジションをまとめて管理できます。各ポジションの損益（P&L）と、ポートフォリオ全体のギリシャ指標（リスク）が自動計算されます。',
        },
        {
          q: 'テーブルのソート機能はありますか？',
          a: 'はい。オプション一覧テーブルの列ヘッダーをクリックすると、その列でソートできます。再度クリックすると、昇順⇔降順が切り替わります。',
        },
        {
          q: '複数銘柄を比較できますか？',
          a: 'はい。「比較」ページから最大5銘柄のオプションを同時に分析・比較できます。',
        },
      ],
    },
    {
      category: '⚠️ 投資判断について',
      questions: [
        {
          q: 'このアプリの分析結果を信じて取引しても大丈夫ですか？',
          a: 'このアプリは「分析補助ツール」であり、投資判断は必ず自己責任で行ってください。理論価格はあくまでモデル上の価格であり、実際の市場とは異なる場合があります。',
        },
        {
          q: '割安なオプションを買えば必ず儲かりますか？',
          a: 'いいえ。理論価格が市場価格より高くても、必ず利益が出るわけではありません。株価の動き、時間の経過、ボラティリティの変化など、様々な要因が影響します。',
        },
        {
          q: '取引コストは考慮されていますか？',
          a: 'いいえ。理論価格の計算では、手数料や税金は考慮されていません。実際の取引では、これらのコストを含めて判断してください。',
        },
        {
          q: '配当は考慮されていますか？',
          a: 'はい。配当利回りがYahoo Financeから取得できる場合、理論価格の計算に含まれます。',
        },
      ],
    },
    {
      category: '🔧 トラブルシューティング',
      questions: [
        {
          q: 'ページが読み込まれません',
          a: 'ブラウザを最新版に更新してください。また、広告ブロッカーやプライバシー保護機能が干渉している可能性があります。一時的に無効にしてお試しください。',
        },
        {
          q: 'チャートが表示されません',
          a: 'データが取得できていない可能性があります。ページをリロードしてください。それでも表示されない場合は、Yahoo Finance APIの制限に達している可能性があります。',
        },
        {
          q: 'ダークモードに切り替えたのに反映されません',
          a: '設定ページで「テーマ」を「ダーク」に設定し、「保存」ボタンをクリックしてください。ページをリロードすると反映されます。',
        },
        {
          q: 'スマートフォンでも使えますか？',
          a: 'はい。レスポンシブデザインに対応しており、スマートフォンやタブレットでも利用できます。ただし、チャートやテーブルは画面が大きいほど見やすくなります。',
        },
      ],
    },
  ];

  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        ❓ よくある質問（FAQ）
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        よくある質問をカテゴリー別にまとめました。探している情報が見つからない場合は、
        マニュアルの他のページもご覧ください。
      </p>

      {faqs.map((category, idx) => (
        <section key={idx} className="mb-12">
          <h2 className="text-3xl font-bold mb-6 dark:text-white">
            {category.category}
          </h2>

          <div className="space-y-4">
            {category.questions.map((item, qIdx) => (
              <Card key={qIdx} className="hover:shadow-md transition">
                <CardHeader className="bg-gray-50 dark:bg-gray-800/50">
                  <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                    Q. {item.q}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    A. {item.a}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {/* さらにヘルプが必要な場合 */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 mt-12">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-300">
            💬 さらにヘルプが必要ですか？
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            FAQ で解決しない場合は、以下のページもご覧ください：
          </p>
          <div className="space-y-2">
            <div>
              <Link
                href="/manual/troubleshooting"
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                🔧 トラブルシューティング
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                具体的な問題の解決方法
              </p>
            </div>
            <div>
              <Link
                href="/manual/glossary"
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                📖 用語集
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                専門用語の意味を調べる
              </p>
            </div>
            <div>
              <Link
                href="/manual"
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                📚 マニュアルトップ
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                全てのマニュアルページを見る
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
