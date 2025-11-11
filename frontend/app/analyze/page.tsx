'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { useTickerSearch } from '@/hooks/useTickerList';
import { useOptionChain, useAvailableExpirations, usePutCallRatio } from '@/hooks/useOptionData';
import { useAddFavorite } from '@/hooks/useFavorites';
import { useSettings } from '@/hooks/useSettings';
import { useExportOptionChain } from '@/hooks/useExport';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { PutCallRatioCard } from '@/components/analysis/PutCallRatioCard';
import { VolumeValueScatter } from '@/components/charts/VolumeValueScatter';
import { IVSmileChart } from '@/components/charts/IVSmileChart';
import { PriceComparisonChart } from '@/components/charts/PriceComparisonChart';
import { VolumeComparisonChart } from '@/components/charts/VolumeComparisonChart';
import { Skeleton } from '@/components/ui/skeleton';

type SortField = 'strike' | 'last_price' | 'theoretical_price' | 'price_difference' | 'theoretical_ratio' | 'delta' | 'gamma' | 'theta' | 'vega' | 'volume' | 'open_interest' | 'implied_volatility';
type SortOrder = 'asc' | 'desc';

export default function AnalyzePage() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicker, setSelectedTicker] = useState('');
  const [selectedExpiration, setSelectedExpiration] = useState('');
  const [optionType, setOptionType] = useState<'call' | 'put'>('call');
  const [sortField, setSortField] = useState<SortField>('strike');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // ユーザー設定を取得
  const { data: settings } = useSettings();

  // URLクエリパラメータからティッカーを取得して自動設定
  useEffect(() => {
    const tickerParam = searchParams.get('ticker');
    if (tickerParam && !selectedTicker) {
      setSelectedTicker(tickerParam.toUpperCase());
    }
  }, [searchParams, selectedTicker]);

  const { data: searchResults, isLoading: searchLoading } = useTickerSearch(
    searchQuery,
    ['sp500', 'nasdaq', 'popular']
  );

  const { data: expirations } = useAvailableExpirations(selectedTicker);

  const { data: optionChain, isLoading: optionLoading, error: optionError } = useOptionChain({
    ticker: selectedTicker,
    expiration: selectedExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });

  const { data: putCallRatio, isLoading: pcrLoading } = usePutCallRatio({
    ticker: selectedTicker,
    expiration: selectedExpiration || undefined,
    risk_free_rate: settings?.risk_free_rate,
    volatility_period: settings?.volatility_period,
    binomial_steps: settings?.binomial_steps,
  });

  const addFavorite = useAddFavorite();
  const exportOptionChain = useExportOptionChain();

  const handleTickerSelect = (ticker: string) => {
    setSelectedTicker(ticker);
    setSearchQuery('');
    setSelectedExpiration('');
  };

  const handleAddFavorite = () => {
    if (selectedTicker) {
      toast.promise(
        addFavorite.mutateAsync({ ticker: selectedTicker }),
        {
          loading: 'お気に入りに追加中...',
          success: `${selectedTicker} をお気に入りに追加しました`,
          error: 'お気に入りの追加に失敗しました',
        }
      );
    }
  };

  const handleExportCSV = () => {
    if (selectedTicker && selectedExpiration) {
      exportOptionChain.mutate({
        ticker: selectedTicker,
        expiration: selectedExpiration,
        option_type: optionType,
        risk_free_rate: settings?.risk_free_rate,
        volatility_period: settings?.volatility_period,
        binomial_steps: settings?.binomial_steps,
      });
    }
  };

  // エラー通知
  useEffect(() => {
    if (optionError) {
      const errorMessage = (optionError as any)?.response?.data?.detail ||
                          (optionError as any)?.message ||
                          'データの取得に失敗しました';

      if (errorMessage.includes('429') || errorMessage.includes('レート制限')) {
        toast.error('APIレート制限に達しました。数分待ってから再度お試しください。', {
          duration: 6000,
        });
      } else {
        toast.error(errorMessage);
      }
    }
  }, [optionError]);

  // 成功通知
  useEffect(() => {
    if (optionChain && selectedTicker && selectedExpiration) {
      toast.success(`${selectedTicker} のオプションデータを取得しました`, {
        duration: 2000,
      });
    }
  }, [optionChain, selectedTicker, selectedExpiration]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      // 同じフィールドをクリックした場合は昇順/降順を切り替え
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // 異なるフィールドをクリックした場合は新しいフィールドで昇順
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return '↕️';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  const sortedOptions = () => {
    const opts = optionType === 'call' ? optionChain?.calls : optionChain?.puts;
    if (!opts) return [];

    return [...opts].sort((a, b) => {
      let aVal: number | undefined;
      let bVal: number | undefined;

      switch (sortField) {
        case 'strike':
          aVal = a.strike;
          bVal = b.strike;
          break;
        case 'last_price':
          aVal = a.last_price;
          bVal = b.last_price;
          break;
        case 'theoretical_price':
          aVal = a.theoretical_price ?? undefined;
          bVal = b.theoretical_price ?? undefined;
          break;
        case 'price_difference':
          aVal = a.price_difference ?? undefined;
          bVal = b.price_difference ?? undefined;
          break;
        case 'theoretical_ratio':
          aVal = a.theoretical_ratio ?? undefined;
          bVal = b.theoretical_ratio ?? undefined;
          break;
        case 'delta':
          aVal = a.greeks?.delta;
          bVal = b.greeks?.delta;
          break;
        case 'gamma':
          aVal = a.greeks?.gamma;
          bVal = b.greeks?.gamma;
          break;
        case 'theta':
          aVal = a.greeks?.theta;
          bVal = b.greeks?.theta;
          break;
        case 'vega':
          aVal = a.greeks?.vega;
          bVal = b.greeks?.vega;
          break;
        case 'volume':
          aVal = a.volume;
          bVal = b.volume;
          break;
        case 'open_interest':
          aVal = a.open_interest;
          bVal = b.open_interest;
          break;
        case 'implied_volatility':
          aVal = a.implied_volatility;
          bVal = b.implied_volatility;
          break;
      }

      // undefined値は最後に配置
      if (aVal === undefined && bVal === undefined) return 0;
      if (aVal === undefined) return 1;
      if (bVal === undefined) return -1;

      const comparison = aVal - bVal;
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  };

  const options = sortedOptions();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 dark:text-white">オプション分析</h1>
          <p className="text-gray-600 dark:text-gray-300">
            銘柄を選択してオプションの理論価格と市場価格を比較します
          </p>
        </div>

        {/* 銘柄検索 */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>銘柄選択</CardTitle>
            <CardDescription>ティッカーシンボルまたは会社名で検索</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="search">銘柄検索</Label>
                <Input
                  id="search"
                  placeholder="例: AAPL, Apple, Microsoft..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {searchLoading && (
                <p className="text-sm text-gray-500">検索中...</p>
              )}

              {searchResults && searchResults.data.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {searchResults.data.slice(0, 12).map((ticker) => (
                    <button
                      key={ticker.ticker}
                      onClick={() => handleTickerSelect(ticker.ticker)}
                      className="p-3 text-left border rounded-lg hover:bg-blue-50 hover:border-blue-500 transition"
                    >
                      <div className="font-bold">{ticker.ticker}</div>
                      <div className="text-sm text-gray-600 truncate">
                        {ticker.name}
                      </div>
                      <div className="text-xs text-gray-400">{ticker.sector}</div>
                    </button>
                  ))}
                </div>
              )}

              {selectedTicker && (
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <div className="font-bold text-lg">{selectedTicker}</div>
                    {optionChain && (
                      <div className="text-sm text-gray-600">
                        現在価格: ${optionChain.underlying_price.toFixed(2)}
                      </div>
                    )}
                  </div>
                  <Button onClick={handleAddFavorite} variant="outline" size="sm">
                    ⭐ お気に入りに追加
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* オプション設定 */}
        {selectedTicker && expirations && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>オプション設定</CardTitle>
              <CardDescription>満期日とオプションタイプを選択</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiration">満期日</Label>
                  <Select
                    id="expiration"
                    value={selectedExpiration}
                    onChange={(e) => setSelectedExpiration(e.target.value)}
                  >
                    <option value="">満期日を選択...</option>
                    {expirations.expirations.map((exp) => (
                      <option key={exp} value={exp}>
                        {exp}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Label htmlFor="optionType">オプションタイプ</Label>
                  <Select
                    id="optionType"
                    value={optionType}
                    onChange={(e) => setOptionType(e.target.value as 'call' | 'put')}
                  >
                    <option value="call">コール (Call)</option>
                    <option value="put">プット (Put)</option>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* プットコールレシオ分析 */}
        {selectedTicker && selectedExpiration && putCallRatio && (
          <div className="mb-6">
            <PutCallRatioCard data={putCallRatio} />
          </div>
        )}

        {pcrLoading && selectedTicker && selectedExpiration && (
          <div className="mb-6">
            <Card className="p-6">
              <div className="text-center text-gray-500">
                プットコールレシオを計算しています...
              </div>
            </Card>
          </div>
        )}

        {/* データ可視化チャート */}
        {selectedTicker && selectedExpiration && optionChain && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* 散布図: 出来高 vs 割安度 */}
            <Card>
              <CardHeader>
                <CardTitle>出来高 vs 割安度</CardTitle>
                <CardDescription>
                  理論価格比率が100%を超えるほど割安の可能性
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VolumeValueScatter options={options || []} optionType={optionType} />
              </CardContent>
            </Card>

            {/* IVスマイルチャート */}
            <Card>
              <CardHeader>
                <CardTitle>IVスマイル</CardTitle>
                <CardDescription>
                  行使価格別のインプライドボラティリティ
                </CardDescription>
              </CardHeader>
              <CardContent>
                <IVSmileChart
                  calls={optionChain.calls}
                  puts={optionChain.puts}
                  underlyingPrice={optionChain.underlying_price}
                />
              </CardContent>
            </Card>

            {/* 価格比較チャート */}
            <Card>
              <CardHeader>
                <CardTitle>市場価格 vs 理論価格</CardTitle>
                <CardDescription>
                  市場価格と理論価格の比較（出来高上位15銘柄）
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PriceComparisonChart options={options || []} optionType={optionType} />
              </CardContent>
            </Card>

            {/* 出来高比較チャート */}
            <Card>
              <CardHeader>
                <CardTitle>出来高・建玉分布</CardTitle>
                <CardDescription>
                  行使価格別の出来高と建玉（黄色=ITM）
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VolumeComparisonChart
                  options={options || []}
                  optionType={optionType}
                  underlyingPrice={optionChain.underlying_price}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* オプションデータ表示 */}
        {selectedTicker && selectedExpiration && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {optionType === 'call' ? 'コール' : 'プット'}オプション一覧
                  </CardTitle>
                  <CardDescription>
                    {optionChain && (
                      <>
                        満期日: {optionChain.expiration} ({optionChain.days_to_expiration}日後) |
                        HV: {(optionChain.historical_volatility * 100).toFixed(2)}%
                      </>
                    )}
                  </CardDescription>
                </div>
                {selectedTicker && selectedExpiration && optionChain && (
                  <Button
                    onClick={handleExportCSV}
                    disabled={exportOptionChain.isPending}
                    variant="outline"
                    size="sm"
                  >
                    {exportOptionChain.isPending ? '📥 エクスポート中...' : '📥 CSVエクスポート'}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {optionLoading && (
                <div className="space-y-4">
                  <div className="flex items-center justify-center py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-gray-600 font-medium">データを読み込んでいます...</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                  </div>
                </div>
              )}

              {optionError && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-3">⚠️</div>
                  <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                    データ取得エラー
                  </h3>
                  <p className="text-yellow-800 mb-2">
                    {(optionError as any)?.message || 'エラーが発生しました'}
                  </p>
                  <p className="text-sm text-yellow-700">
                    Yahoo Finance APIのレート制限に達している可能性があります。
                    <br />
                    15〜30分ほど待ってから再度お試しください。
                  </p>
                </div>
              )}

              {options && options.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 dark:bg-gray-800">
                      <tr>
                        <th
                          className="p-2 text-left cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('strike')}
                        >
                          行使価格 {getSortIcon('strike')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('last_price')}
                        >
                          市場価格 {getSortIcon('last_price')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('theoretical_price')}
                        >
                          理論価格 {getSortIcon('theoretical_price')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('price_difference')}
                        >
                          差額 {getSortIcon('price_difference')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('theoretical_ratio')}
                        >
                          理論比率 {getSortIcon('theoretical_ratio')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('delta')}
                        >
                          Delta {getSortIcon('delta')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('gamma')}
                        >
                          Gamma {getSortIcon('gamma')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('theta')}
                        >
                          Theta {getSortIcon('theta')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('vega')}
                        >
                          Vega {getSortIcon('vega')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('volume')}
                        >
                          出来高 {getSortIcon('volume')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('open_interest')}
                        >
                          建玉 {getSortIcon('open_interest')}
                        </th>
                        <th
                          className="p-2 text-right cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white"
                          onClick={() => handleSort('implied_volatility')}
                        >
                          IV {getSortIcon('implied_volatility')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {options.map((option, index) => {
                        const isUndervalued =
                          option.theoretical_ratio &&
                          option.theoretical_ratio > 100;
                        return (
                          <tr
                            key={index}
                            className={`border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 ${
                              option.in_the_money ? 'bg-yellow-50 dark:bg-yellow-900' : ''
                            }`}
                          >
                            <td className="p-2 font-bold dark:text-white">${option.strike}</td>
                            <td className="p-2 text-right dark:text-white">${option.last_price.toFixed(2)}</td>
                            <td className="p-2 text-right dark:text-white">
                              ${option.theoretical_price?.toFixed(2) || '-'}
                            </td>
                            <td
                              className={`p-2 text-right font-semibold ${
                                option.price_difference && option.price_difference < 0
                                  ? 'text-green-600'
                                  : 'text-red-600'
                              }`}
                            >
                              {option.price_difference
                                ? `$${option.price_difference.toFixed(2)}`
                                : '-'}
                            </td>
                            <td
                              className={`p-2 text-right font-semibold ${
                                isUndervalued ? 'text-green-600' : 'text-gray-900 dark:text-white'
                              }`}
                            >
                              {option.theoretical_ratio
                                ? `${option.theoretical_ratio.toFixed(1)}%`
                                : '-'}
                            </td>
                            <td className="p-2 text-right text-blue-600 font-medium">
                              {option.greeks?.delta.toFixed(3) || '-'}
                            </td>
                            <td className="p-2 text-right text-purple-600 font-medium">
                              {option.greeks?.gamma.toFixed(4) || '-'}
                            </td>
                            <td className="p-2 text-right text-red-600 font-medium">
                              {option.greeks?.theta.toFixed(4) || '-'}
                            </td>
                            <td className="p-2 text-right text-green-600 font-medium">
                              {option.greeks?.vega.toFixed(4) || '-'}
                            </td>
                            <td className="p-2 text-right dark:text-white">{option.volume.toLocaleString()}</td>
                            <td className="p-2 text-right dark:text-white">
                              {option.open_interest.toLocaleString()}
                            </td>
                            <td className="p-2 text-right dark:text-white">
                              {(option.implied_volatility * 100).toFixed(1)}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                options &&
                options.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">オプションデータがありません</p>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        )}

        {!selectedTicker && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-2">銘柄を選択してください</h3>
              <p className="text-gray-600">
                上の検索ボックスから銘柄を検索して分析を開始します
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
