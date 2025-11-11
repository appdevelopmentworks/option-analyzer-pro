import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TroubleshootingPage() {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6 dark:text-white">
        🔧 トラブルシューティング
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
        よくある問題と解決方法をまとめました。問題が解決しない場合は、FAQもご確認ください。
      </p>

      {/* データ表示の問題 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📊 データが表示されない
        </h2>

        <div className="space-y-6">
          <Card className="border-2 border-red-500">
            <CardHeader className="bg-red-50 dark:bg-red-900/30">
              <CardTitle>問題: オプションデータが表示されない</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="mb-4">
                <p className="font-semibold mb-2 dark:text-white">原因1: Yahoo Finance APIのレート制限</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  短時間に多くのリクエストを送ると、APIが一時的にブロックします。
                </p>
                <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                  <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">解決方法:</p>
                  <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• 15〜30分待ってから再度お試しください</li>
                    <li>• ブラウザをリロード（F5またはCtrl+R）</li>
                    <li>• 短時間に多くの銘柄を検索しない</li>
                  </ul>
                </div>
              </div>

              <div className="mb-4">
                <p className="font-semibold mb-2 dark:text-white">原因2: 銘柄にオプションデータが存在しない</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  全ての株式でオプション取引があるわけではありません。
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-500">
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">解決方法:</p>
                  <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• S&P 500やNASDAQ 100の銘柄を選ぶ</li>
                    <li>• 時価総額が大きい銘柄を選ぶ</li>
                    <li>• AAPL、MSFT、TSLAなどの人気銘柄で試す</li>
                  </ul>
                </div>
              </div>

              <div>
                <p className="font-semibold mb-2 dark:text-white">原因3: ネットワークエラー</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  インターネット接続やサーバーの問題。
                </p>
                <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded border-l-4 border-yellow-500">
                  <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">解決方法:</p>
                  <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• インターネット接続を確認</li>
                    <li>• VPNを使用している場合は一時的にオフ</li>
                    <li>• ブラウザのキャッシュをクリア</li>
                    <li>• 別のブラウザで試す</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-orange-50 dark:bg-orange-900/30">
              <CardTitle>問題: 理論価格が表示されないオプションがある</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                市場価格がゼロ、または出来高がないオプションは理論価格を計算できません。
              </p>
              <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">解決方法:</p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 出来高が100以上のオプションを選ぶ</li>
                  <li>• ATM（アット・ザ・マネー）付近のオプションを選ぶ</li>
                  <li>• 満期日が近すぎる・遠すぎるオプションは避ける</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* チャート表示の問題 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          📈 チャートが表示されない
        </h2>

        <Card>
          <CardHeader className="bg-purple-50 dark:bg-purple-900/30">
            <CardTitle>チャートが空白または壊れている</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <p className="font-semibold mb-2 dark:text-white">原因: データが不足している</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  チャート表示に必要なデータが取得できていません。
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded">
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">解決方法:</p>
                  <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                    <li>• ページをリロード（F5）</li>
                    <li>• 別の満期日を選択</li>
                    <li>• 別の銘柄で試す</li>
                    <li>• ブラウザのコンソールでエラーを確認（F12キー）</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 設定の問題 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          ⚙️ 設定が反映されない
        </h2>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/30">
              <CardTitle>ダークモードに切り替わらない</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
                <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">解決方法:</p>
                <ol className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>1. 設定ページでテーマを「ダーク」に設定</li>
                  <li>2. 「保存」ボタンをクリック</li>
                  <li>3. ページをリロード（F5）</li>
                  <li>4. それでも反映されない場合、ブラウザのキャッシュをクリア</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-green-50 dark:bg-green-900/30">
              <CardTitle>計算パラメータが反映されない</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                無リスク金利、ボラティリティ期間、二項ステップ数を変更しても、理論価格が変わらない。
              </p>
              <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded border-l-4 border-yellow-500">
                <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300 mb-2">解決方法:</p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 設定変更後、必ず「保存」ボタンをクリック</li>
                  <li>• 分析ページをリロードまたは銘柄を再選択</li>
                  <li>• キャッシュが残っている場合は、数分待ってから再度試す</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* お気に入り・ポートフォリオの問題 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          💾 データが保存されない
        </h2>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-red-50 dark:bg-red-900/30">
              <CardTitle>お気に入りやポートフォリオが消えた</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                ブラウザのローカルストレージにデータを保存しているため、以下の場合にデータが消えます。
              </p>
              <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded mb-4">
                <p className="text-sm font-semibold text-orange-800 dark:text-orange-300 mb-2">
                  データが消える原因:
                </p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• ブラウザのキャッシュ・Cookie削除</li>
                  <li>• プライベートモード（シークレットモード）を使用</li>
                  <li>• 別のブラウザを使用</li>
                  <li>• 別のデバイスを使用</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded border-l-4 border-blue-500">
                <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">対策:</p>
                <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• 同じブラウザを使い続ける</li>
                  <li>• ブラウザのデータ削除時に注意</li>
                  <li>• 重要なポートフォリオはCSVエクスポートで保存</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* パフォーマンスの問題 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          ⚡ 動作が遅い
        </h2>

        <Card>
          <CardHeader className="bg-yellow-50 dark:bg-yellow-900/30">
            <CardTitle>ページの読み込みや操作が遅い</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded border-l-4 border-green-500">
              <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">改善方法:</p>
              <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
                <li>• ブラウザのキャッシュをクリア</li>
                <li>• 不要なブラウザタブを閉じる</li>
                <li>• ブラウザの拡張機能を一時的に無効化</li>
                <li>• 別のブラウザで試す（Chrome、Edge推奨）</li>
                <li>• デバイスを再起動</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ブラウザ互換性 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 dark:text-white">
          🌐 ブラウザの互換性
        </h2>

        <Card>
          <CardHeader className="bg-green-50 dark:bg-green-900/30">
            <CardTitle>推奨ブラウザとバージョン</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">✅ 推奨</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• Google Chrome（最新版）</li>
                  <li>• Microsoft Edge（最新版）</li>
                  <li>• Safari（最新版）</li>
                  <li>• Firefox（最新版）</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 p-4 rounded">
                <p className="font-semibold mb-2 dark:text-white">⚠️ 非推奨</p>
                <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-300">
                  <li>• Internet Explorer（非対応）</li>
                  <li>• 古いバージョンのブラウザ</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* それでも解決しない場合 */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-white text-2xl">🆘 それでも解決しない場合</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            上記の方法で解決しない場合は、以下もご確認ください：
          </p>
          <div className="space-y-2">
            <a href="/manual/faq" className="block text-white hover:text-white/80 underline">
              → よくある質問（FAQ）
            </a>
            <a href="/manual" className="block text-white hover:text-white/80 underline">
              → マニュアルトップに戻る
            </a>
          </div>
          <div className="mt-6 bg-white/10 p-4 rounded">
            <p className="text-sm">
              <strong>開発者向け:</strong> ブラウザのコンソール（F12キー）でエラーメッセージを確認すると、
              問題の特定に役立つ場合があります。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
