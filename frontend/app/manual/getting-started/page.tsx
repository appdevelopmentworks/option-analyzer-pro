import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function GettingStartedPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        🚀 クイックスタート
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        初めての方でも5分で使い始められます。最初のオプション分析をステップバイステップで進めましょう。
      </p>

      {/* ステップ1: 銘柄を選ぶ */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
            1
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">
            銘柄を選ぶ
          </h2>
        </div>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 mb-6">
          <CardContent className="pt-6">
            <p className="mb-4 dark:text-gray-300">
              まずは<Link href="/analyze" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">分析ページ</Link>にアクセスします。
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded">
              <p className="font-semibold mb-3 dark:text-white">📝 銘柄の検索方法</p>
              <ol className="space-y-2 text-sm dark:text-gray-300">
                <li>
                  <strong>1.</strong> 検索ボックスにティッカーシンボル（例: AAPL）または会社名（例: Apple）を入力
                </li>
                <li>
                  <strong>2.</strong> 候補が表示されるので、分析したい銘柄をクリック
                </li>
                <li>
                  <strong>3.</strong> 現在の株価が表示されます
                </li>
              </ol>
            </div>
          </CardContent>
        </Card>

        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg border-l-4 border-blue-500">
          <p className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
            💡 初心者へのおすすめ銘柄
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
            最初は以下のような有名銘柄から始めると良いでしょう：
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div className="bg-white dark:bg-gray-700 p-2 rounded text-center dark:text-white">
              <strong>AAPL</strong><br/>
              <span className="text-gray-500 dark:text-gray-400 text-xs">Apple</span>
            </div>
            <div className="bg-white dark:bg-gray-700 p-2 rounded text-center dark:text-white">
              <strong>MSFT</strong><br/>
              <span className="text-gray-500 dark:text-gray-400 text-xs">Microsoft</span>
            </div>
            <div className="bg-white dark:bg-gray-700 p-2 rounded text-center dark:text-white">
              <strong>TSLA</strong><br/>
              <span className="text-gray-500 dark:text-gray-400 text-xs">Tesla</span>
            </div>
            <div className="bg-white dark:bg-gray-700 p-2 rounded text-center dark:text-white">
              <strong>SPY</strong><br/>
              <span className="text-gray-500 dark:text-gray-400 text-xs">S&P 500 ETF</span>
            </div>
          </div>
        </div>
      </section>

      {/* ステップ2: 満期日を選ぶ */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
            2
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">
            満期日を選ぶ
          </h2>
        </div>

        <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 mb-6">
          <CardContent className="pt-6">
            <p className="mb-4 dark:text-gray-300">
              銘柄を選ぶと、「満期日」のプルダウンメニューが表示されます。
            </p>

            <div className="bg-white dark:bg-gray-800 p-4 rounded mb-4">
              <p className="font-semibold mb-2 dark:text-white">満期日とは？</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                オプションの権利が有効な最終日のことです。この日を過ぎると、オプションは無価値になります。
              </p>
            </div>

            <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded border-l-4 border-purple-500">
              <p className="font-semibold text-purple-800 dark:text-purple-300 mb-2">
                📅 満期日の選び方
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li>
                  <strong>短期（1〜2週間）:</strong> 短期トレード向け。時間減衰（Theta）が大きいので注意。
                </li>
                <li>
                  <strong>中期（1〜3ヶ月）:</strong> バランスが良く、初心者におすすめ。
                </li>
                <li>
                  <strong>長期（6ヶ月以上）:</strong> じっくり保有したい場合。時間的余裕があります。
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ステップ3: コール/プットを選ぶ */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
            3
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">
            コール/プットを選ぶ
          </h2>
        </div>

        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="pt-6">
            <p className="mb-4 dark:text-gray-300">
              ボタンで「Call」または「Put」を切り替えます。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded border-2 border-blue-500">
                <p className="font-bold text-blue-700 dark:text-blue-300 mb-2">
                  📞 コールオプション
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  株価が<strong>上がる</strong>と予想する時に選択
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 italic">
                  例: Appleの新製品発表で株価が上がりそう → コールを買う
                </p>
              </div>

              <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded border-2 border-red-500">
                <p className="font-bold text-red-700 dark:text-red-300 mb-2">
                  📉 プットオプション
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  株価が<strong>下がる</strong>と予想する時に選択
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 italic">
                  例: 決算が悪くて株価が下がりそう → プットを買う
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ステップ4: 結果を見る */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-yellow-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
            4
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">
            結果を見る
          </h2>
        </div>

        <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 mb-6">
          <CardContent className="pt-6">
            <p className="mb-4 dark:text-gray-300">
              設定が完了すると、オプション一覧と4つのチャートが表示されます。
            </p>

            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">📊 オプション一覧テーブル</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  全てのオプションが行使価格順に表示されます。列の見出しをクリックすると、その項目でソートできます。
                </p>
                <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded border-l-4 border-green-500">
                  <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-1">
                    💡 注目すべき列
                  </p>
                  <ul className="text-xs space-y-1 text-gray-700 dark:text-gray-300">
                    <li>
                      <strong>差額:</strong> 緑色（マイナス）= 割安の可能性、赤色（プラス）= 割高の可能性
                    </li>
                    <li>
                      <strong>理論比率:</strong> 100%以上 = 割安の可能性、100%未満 = 割高の可能性
                    </li>
                    <li>
                      <strong>黄色の背景:</strong> イン・ザ・マネー（ITM）のオプション
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">📈 4つのチャート</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded">
                    <strong className="text-blue-700 dark:text-blue-300">価格比較チャート</strong>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                      市場価格 vs 理論価格を比較
                    </p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/30 p-2 rounded">
                    <strong className="text-purple-700 dark:text-purple-300">IVスマイル</strong>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                      インプライドボラティリティの分布
                    </p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/30 p-2 rounded">
                    <strong className="text-green-700 dark:text-green-300">出来高比較</strong>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                      取引量が多いオプションを発見
                    </p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/30 p-2 rounded">
                    <strong className="text-red-700 dark:text-red-300">散布図</strong>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                      出来高と理論比率の関係
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded border-l-4 border-blue-500">
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
            📖 詳しい見方を知りたい方は
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <Link href="/manual/reading-results" className="text-blue-600 dark:text-blue-400 hover:underline">
              「結果の見方」ページ
            </Link>
            で、各項目の意味や使い方を詳しく解説しています。
          </p>
        </div>
      </section>

      {/* ステップ5: 便利機能 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-pink-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
            5
          </div>
          <h2 className="text-3xl font-bold mb-0 dark:text-white">
            便利機能を使う
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">⭐ お気に入りに追加</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                よく見る銘柄は「お気に入りに追加」ボタンで保存。
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                次回からは<Link href="/favorites" className="text-blue-600 dark:text-blue-400 hover:underline">お気に入りページ</Link>から素早くアクセスできます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📥 CSVエクスポート</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                データをCSVファイルでダウンロード。
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Excelで詳細分析したい時に便利です。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📊 複数銘柄比較</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                最大5銘柄を同時に比較できます。
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                <Link href="/compare" className="text-blue-600 dark:text-blue-400 hover:underline">比較ページ</Link>から利用できます。
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💼 ポートフォリオ管理</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                保有ポジションをまとめて管理。
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                <Link href="/portfolio" className="text-blue-600 dark:text-blue-400 hover:underline">ポートフォリオページ</Link>で損益とリスクを追跡できます。
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* よくあるつまずきポイント */}
      <Card className="bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 mb-12">
        <CardHeader>
          <CardTitle className="text-orange-700 dark:text-orange-300">
            ⚠️ よくあるつまずきポイント
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                Q. データが表示されません
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                A. Yahoo Finance APIのレート制限に達している可能性があります。15〜30分待ってから再度お試しください。
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                Q. 理論価格が表示されないオプションがあります
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                A. 市場価格や出来高がないオプションは、理論価格を計算できません。取引が活発なオプションを選びましょう。
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white mb-1">
                Q. どのオプションを選べばいいかわかりません
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                A. 最初は、理論比率が100%以上で、出来高が多いオプションから始めるのがおすすめです。
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 次のステップ */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">🎉 準備完了！</h2>
        <p className="mb-6">
          これで基本的な使い方はマスターできました。
          さっそくオプション分析を始めるか、より詳しい使い方を学びましょう。
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/analyze">
            <Button variant="secondary" size="lg">
              📊 今すぐ分析を始める
            </Button>
          </Link>
          <Link href="/manual/reading-results">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              📖 結果の詳しい見方を学ぶ
            </Button>
          </Link>
          <Link href="/manual/basics/greeks">
            <Button variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white">
              🎓 ギリシャ指標を学ぶ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
