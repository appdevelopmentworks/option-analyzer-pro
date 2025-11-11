'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { usePortfolio, useAddPosition, useRemovePosition, useRefreshPortfolio } from '@/hooks/usePortfolio';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { ArrowLeft, Plus, Trash2, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import Link from 'next/link';

export default function PortfolioDetailPage() {
  const params = useParams();
  const router = useRouter();
  const portfolioId = params.id as string;

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    ticker: '',
    option_type: 'call',
    strike: '',
    expiration: '',
    quantity: '',
    entry_price: '',
  });

  const { data: portfolio, isLoading } = usePortfolio(portfolioId);
  const addPosition = useAddPosition();
  const removePosition = useRemovePosition();
  const refreshPortfolio = useRefreshPortfolio();

  const handleAddPosition = () => {
    if (formData.ticker && formData.strike && formData.expiration && formData.quantity && formData.entry_price) {
      addPosition.mutate(
        {
          portfolioId,
          position: {
            ticker: formData.ticker.toUpperCase(),
            option_type: formData.option_type,
            strike: parseFloat(formData.strike),
            expiration: formData.expiration,
            quantity: parseInt(formData.quantity),
            entry_price: parseFloat(formData.entry_price),
          },
        },
        {
          onSuccess: () => {
            setFormData({
              ticker: '',
              option_type: 'call',
              strike: '',
              expiration: '',
              quantity: '',
              entry_price: '',
            });
            setShowAddForm(false);
          },
        }
      );
    }
  };

  const handleRemovePosition = (positionId: string) => {
    if (confirm('このポジションを削除しますか？')) {
      removePosition.mutate({ portfolioId, positionId });
    }
  };

  const handleRefresh = () => {
    refreshPortfolio.mutate(portfolioId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">読み込み中...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
        <div className="max-w-7xl mx-auto">
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-red-500">ポートフォリオが見つかりません</p>
              <Link href="/portfolio">
                <Button className="mt-4">ポートフォリオ一覧に戻る</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link href="/portfolio">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              戻る
            </Button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 dark:text-white">{portfolio.name}</h1>
              {portfolio.description && (
                <p className="text-gray-600 dark:text-gray-300">{portfolio.description}</p>
              )}
            </div>
            <Button onClick={handleRefresh} disabled={refreshPortfolio.isPending}>
              <RefreshCw className="w-4 h-4 mr-2" />
              {refreshPortfolio.isPending ? '更新中...' : '更新'}
            </Button>
          </div>
        </div>

        {/* サマリーカード */}
        {portfolio.summary && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm dark:text-gray-300">合計評価額</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold dark:text-white">
                  ${portfolio.summary.total_value.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  取得コスト: ${portfolio.summary.total_cost.toLocaleString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm dark:text-gray-300">合計損益</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  {portfolio.summary.total_pnl >= 0 ? (
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  ) : (
                    <TrendingDown className="w-6 h-6 text-red-600" />
                  )}
                  <p
                    className={`text-2xl font-bold ${
                      portfolio.summary.total_pnl >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    ${portfolio.summary.total_pnl.toLocaleString()}
                  </p>
                </div>
                <p
                  className={`text-sm ${
                    portfolio.summary.total_pnl_percent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {portfolio.summary.total_pnl_percent >= 0 ? '+' : ''}
                  {portfolio.summary.total_pnl_percent.toFixed(2)}%
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm dark:text-gray-300">ポートフォリオGreeks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Delta:</span>
                    <span className="ml-2 font-semibold dark:text-white">
                      {portfolio.summary.total_delta.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Gamma:</span>
                    <span className="ml-2 font-semibold dark:text-white">
                      {portfolio.summary.total_gamma.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Theta:</span>
                    <span className="ml-2 font-semibold dark:text-white">
                      {portfolio.summary.total_theta.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Vega:</span>
                    <span className="ml-2 font-semibold dark:text-white">
                      {portfolio.summary.total_vega.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ポジション追加ボタン */}
        <div className="mb-6">
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" />
            ポジションを追加
          </Button>
        </div>

        {/* ポジション追加フォーム */}
        {showAddForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>新しいポジション</CardTitle>
              <CardDescription>オプションポジションの詳細を入力してください</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="ticker">ティッカー</Label>
                  <Input
                    id="ticker"
                    placeholder="AAPL"
                    value={formData.ticker}
                    onChange={(e) => setFormData({ ...formData, ticker: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="option_type">オプションタイプ</Label>
                  <Select
                    id="option_type"
                    value={formData.option_type}
                    onChange={(e) => setFormData({ ...formData, option_type: e.target.value })}
                  >
                    <option value="call">コール (Call)</option>
                    <option value="put">プット (Put)</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="strike">行使価格</Label>
                  <Input
                    id="strike"
                    type="number"
                    step="0.01"
                    placeholder="150.00"
                    value={formData.strike}
                    onChange={(e) => setFormData({ ...formData, strike: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="expiration">満期日</Label>
                  <Input
                    id="expiration"
                    type="date"
                    value={formData.expiration}
                    onChange={(e) => setFormData({ ...formData, expiration: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="quantity">数量（ロング=正、ショート=負）</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="10"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="entry_price">取得価格</Label>
                  <Input
                    id="entry_price"
                    type="number"
                    step="0.01"
                    placeholder="5.50"
                    value={formData.entry_price}
                    onChange={(e) => setFormData({ ...formData, entry_price: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button onClick={handleAddPosition} disabled={addPosition.isPending}>
                  {addPosition.isPending ? '追加中...' : '追加'}
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  キャンセル
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* ポジション一覧 */}
        <Card>
          <CardHeader>
            <CardTitle>ポジション一覧</CardTitle>
            <CardDescription>
              {portfolio.positions.length}件のポジション
            </CardDescription>
          </CardHeader>
          <CardContent>
            {portfolio.positions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 dark:bg-gray-800">
                    <tr>
                      <th className="p-2 text-left">銘柄</th>
                      <th className="p-2 text-left">タイプ</th>
                      <th className="p-2 text-right">行使価格</th>
                      <th className="p-2 text-right">満期日</th>
                      <th className="p-2 text-right">数量</th>
                      <th className="p-2 text-right">取得価格</th>
                      <th className="p-2 text-right">現在価格</th>
                      <th className="p-2 text-right">含み損益</th>
                      <th className="p-2 text-right">Delta</th>
                      <th className="p-2 text-right">Gamma</th>
                      <th className="p-2 text-right">Theta</th>
                      <th className="p-2 text-center">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.positions.map((position) => (
                      <tr key={position.id} className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="p-2 font-bold dark:text-white">{position.ticker}</td>
                        <td className="p-2">
                          <span
                            className={`px-2 py-1 rounded text-xs ${
                              position.option_type === 'call'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}
                          >
                            {position.option_type === 'call' ? 'Call' : 'Put'}
                          </span>
                        </td>
                        <td className="p-2 text-right dark:text-white">${position.strike}</td>
                        <td className="p-2 text-right dark:text-white">{position.expiration}</td>
                        <td className="p-2 text-right dark:text-white">{position.quantity}</td>
                        <td className="p-2 text-right dark:text-white">${position.entry_price.toFixed(2)}</td>
                        <td className="p-2 text-right dark:text-white">
                          {position.current_price ? `$${position.current_price.toFixed(2)}` : '-'}
                        </td>
                        <td
                          className={`p-2 text-right font-semibold ${
                            (position.unrealized_pnl ?? 0) >= 0
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {position.unrealized_pnl
                            ? `$${position.unrealized_pnl.toFixed(2)}`
                            : '-'}
                        </td>
                        <td className="p-2 text-right text-blue-600 font-medium">
                          {position.delta?.toFixed(2) ?? '-'}
                        </td>
                        <td className="p-2 text-right text-purple-600 font-medium">
                          {position.gamma?.toFixed(2) ?? '-'}
                        </td>
                        <td className="p-2 text-right text-red-600 font-medium">
                          {position.theta?.toFixed(2) ?? '-'}
                        </td>
                        <td className="p-2 text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemovePosition(position.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  ポジションがありません
                </p>
                <Button onClick={() => setShowAddForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  最初のポジションを追加
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
