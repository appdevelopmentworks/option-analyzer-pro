'use client';

import { useState } from 'react';
import { useTickerSearch } from '@/hooks/useTickerList';
import { useOptionChain } from '@/hooks/useOptionData';
import { useSettings } from '@/hooks/useSettings';
import { useExportOptionChain } from '@/hooks/useExport';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, Plus, TrendingUp, BarChart3 } from 'lucide-react';

interface SelectedTicker {
  ticker: string;
  name: string;
}

export default function ComparePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTickers, setSelectedTickers] = useState<SelectedTicker[]>([]);
  const [commonExpiration, setCommonExpiration] = useState('');

  // ユーザー設定を取得
  const { data: settings } = useSettings();

  const { data: searchResults, isLoading: searchLoading } = useTickerSearch(
    searchQuery,
    ['sp500', 'nasdaq', 'popular']
  );

  const handleAddTicker = (ticker: string, name: string) => {
    if (selectedTickers.length < 5 && !selectedTickers.find(t => t.ticker === ticker)) {
      setSelectedTickers([...selectedTickers, { ticker, name }]);
      setSearchQuery('');
    }
  };

  const handleRemoveTicker = (ticker: string) => {
    setSelectedTickers(selectedTickers.filter(t => t.ticker !== ticker));
  };

  const exportOptionChain = useExportOptionChain();

  const handleExportCSV = (ticker: string) => {
    if (ticker && commonExpiration) {
      exportOptionChain.mutate({
        ticker: ticker,
        expiration: commonExpiration,
        option_type: 'both',
        risk_free_rate: settings?.risk_free_rate,
        volatility_period: settings?.volatility_period,
        binomial_steps: settings?.binomial_steps,
      });
    }
  };

  // 各銘柄のオプションデータを取得（フックのルールに従う）
  const option1 = useOptionChain({
    ticker: selectedTickers[0]?.ticker || '',
    expiration: commonExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });
  const option2 = useOptionChain({
    ticker: selectedTickers[1]?.ticker || '',
    expiration: commonExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });
  const option3 = useOptionChain({
    ticker: selectedTickers[2]?.ticker || '',
    expiration: commonExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });
  const option4 = useOptionChain({
    ticker: selectedTickers[3]?.ticker || '',
    expiration: commonExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });
  const option5 = useOptionChain({
    ticker: selectedTickers[4]?.ticker || '',
    expiration: commonExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });

  const optionData = selectedTickers.map(({ ticker }, index) => {
    const options = [option1, option2, option3, option4, option5];
    return { ticker, ...options[index] };
  });

  // 共通の満期日を取得
  const allExpirations = optionData
    .filter(d => d.data)
    .map(d => d.data!.available_expirations)
    .flat();

  const commonExpirations = allExpirations.length > 0
    ? Array.from(new Set(allExpirations)).sort()
    : [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3 dark:text-white">
            <BarChart3 className="w-10 h-10" />
            複数銘柄比較
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            最大5銘柄のオプション価格を横並びで比較できます
          </p>
        </div>

        {/* 銘柄選択 */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>銘柄選択（{selectedTickers.length}/5）</CardTitle>
            <CardDescription>比較したい銘柄を追加してください</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* 選択済み銘柄 */}
              {selectedTickers.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedTickers.map(({ ticker, name }) => (
                    <div
                      key={ticker}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-100 border border-blue-300 rounded-lg"
                    >
                      <div>
                        <div className="font-bold text-blue-900">{ticker}</div>
                        <div className="text-xs text-blue-700">{name}</div>
                      </div>
                      <button
                        onClick={() => handleRemoveTicker(ticker)}
                        className="text-blue-700 hover:text-blue-900"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* 銘柄検索 */}
              {selectedTickers.length < 5 && (
                <div>
                  <Label htmlFor="search">銘柄を追加</Label>
                  <Input
                    id="search"
                    placeholder="例: AAPL, Apple, Microsoft..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              )}

              {searchLoading && (
                <p className="text-sm text-gray-500">検索中...</p>
              )}

              {searchResults && searchResults.data.length > 0 && selectedTickers.length < 5 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {searchResults.data.slice(0, 12).map((ticker) => {
                    const isSelected = selectedTickers.find(t => t.ticker === ticker.ticker);
                    return (
                      <button
                        key={ticker.ticker}
                        onClick={() => handleAddTicker(ticker.ticker, ticker.name)}
                        disabled={!!isSelected}
                        className={`p-3 text-left border rounded-lg transition ${
                          isSelected
                            ? 'bg-gray-100 border-gray-300 cursor-not-allowed'
                            : 'hover:bg-blue-50 hover:border-blue-500'
                        }`}
                      >
                        <div className="font-bold">{ticker.ticker}</div>
                        <div className="text-sm text-gray-600 truncate">
                          {ticker.name}
                        </div>
                        <div className="text-xs text-gray-400">{ticker.sector}</div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 満期日選択 */}
        {selectedTickers.length > 0 && commonExpirations.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>満期日選択</CardTitle>
              <CardDescription>比較する満期日を選択してください</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {commonExpirations.slice(0, 8).map((exp) => (
                  <button
                    key={exp}
                    onClick={() => setCommonExpiration(exp)}
                    className={`px-4 py-2 rounded-lg border-2 transition ${
                      commonExpiration === exp
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white border-gray-300 hover:border-blue-500'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 比較テーブル */}
        {selectedTickers.length > 0 && commonExpiration && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>オプション価格比較</CardTitle>
                  <CardDescription>
                    満期日: {commonExpiration}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {selectedTickers.map(({ ticker }) => (
                    <Button
                      key={ticker}
                      onClick={() => handleExportCSV(ticker)}
                      disabled={exportOptionChain.isPending}
                      variant="outline"
                      size="sm"
                    >
                      {exportOptionChain.isPending ? '📥...' : `📥 ${ticker}`}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {optionData.some(d => d.isLoading) && (
                <div className="text-center py-8">
                  <p className="text-gray-500">データを読み込んでいます...</p>
                </div>
              )}

              {optionData.every(d => !d.isLoading) && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="p-2 text-left sticky left-0 bg-gray-100">指標</th>
                        {selectedTickers.map(({ ticker }) => (
                          <th key={ticker} className="p-2 text-center border-l">
                            {ticker}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* 原資産価格 */}
                      <tr className="border-t hover:bg-gray-50">
                        <td className="p-2 font-semibold sticky left-0 bg-white">
                          原資産価格
                        </td>
                        {optionData.map(({ ticker, data }) => (
                          <td key={ticker} className="p-2 text-center border-l">
                            {data ? `$${data.underlying_price.toFixed(2)}` : '-'}
                          </td>
                        ))}
                      </tr>

                      {/* HV */}
                      <tr className="border-t hover:bg-gray-50">
                        <td className="p-2 font-semibold sticky left-0 bg-white">
                          ヒストリカルボラティリティ
                        </td>
                        {optionData.map(({ ticker, data }) => (
                          <td key={ticker} className="p-2 text-center border-l">
                            {data ? `${(data.historical_volatility * 100).toFixed(2)}%` : '-'}
                          </td>
                        ))}
                      </tr>

                      {/* 満期までの日数 */}
                      <tr className="border-t hover:bg-gray-50">
                        <td className="p-2 font-semibold sticky left-0 bg-white">
                          満期までの日数
                        </td>
                        {optionData.map(({ ticker, data }) => (
                          <td key={ticker} className="p-2 text-center border-l">
                            {data ? `${data.days_to_expiration}日` : '-'}
                          </td>
                        ))}
                      </tr>

                      {/* ATMコールオプション */}
                      <tr className="border-t bg-blue-50">
                        <td className="p-2 font-bold sticky left-0 bg-blue-50" colSpan={selectedTickers.length + 1}>
                          ATMコールオプション（原資産価格に最も近い行使価格）
                        </td>
                      </tr>

                      {optionData.map(({ ticker, data }) => {
                        if (!data) return null;

                        // ATMに最も近いコールオプションを見つける
                        const atmCall = data.calls.reduce((prev, curr) => {
                          const prevDiff = Math.abs(prev.strike - data.underlying_price);
                          const currDiff = Math.abs(curr.strike - data.underlying_price);
                          return currDiff < prevDiff ? curr : prev;
                        });

                        return (
                          <tr key={`atm-call-${ticker}`} className="border-t hover:bg-gray-50">
                            <td className="p-2 sticky left-0 bg-white">
                              <div className="font-semibold">{ticker}</div>
                              <div className="text-xs text-gray-500">
                                行使価格: ${atmCall.strike}
                              </div>
                            </td>
                            <td className="p-2 text-center border-l" colSpan={selectedTickers.length}>
                              <div className="grid grid-cols-4 gap-2 text-xs">
                                <div>
                                  <div className="text-gray-600">市場価格</div>
                                  <div className="font-bold">${atmCall.last_price.toFixed(2)}</div>
                                </div>
                                <div>
                                  <div className="text-gray-600">理論価格</div>
                                  <div className="font-bold text-blue-600">
                                    ${atmCall.theoretical_price?.toFixed(2) || '-'}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-gray-600">Delta</div>
                                  <div className="font-bold text-purple-600">
                                    {atmCall.greeks?.delta.toFixed(3) || '-'}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-gray-600">IV</div>
                                  <div className="font-bold">
                                    {(atmCall.implied_volatility * 100).toFixed(1)}%
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {optionData.some(d => d.error) && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center mt-4">
                  <div className="text-4xl mb-3">⚠️</div>
                  <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                    一部のデータ取得に失敗しました
                  </h3>
                  <p className="text-sm text-yellow-700">
                    Yahoo Finance APIのレート制限に達している可能性があります。
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* 初期状態のメッセージ */}
        {selectedTickers.length === 0 && (
          <Card>
            <CardContent className="py-16 text-center">
              <TrendingUp className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                銘柄を追加して比較を開始
              </h3>
              <p className="text-gray-500">
                上の検索ボックスから最大5銘柄まで追加できます
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
