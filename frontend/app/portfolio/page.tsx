'use client';

import { useState } from 'react';
import { usePortfolios, useCreatePortfolio, useDeletePortfolio, useRefreshPortfolio } from '@/hooks/usePortfolio';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { Plus, Trash2, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';

export default function PortfolioPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPortfolioName, setNewPortfolioName] = useState('');
  const [newPortfolioDescription, setNewPortfolioDescription] = useState('');

  const { data: portfolios, isLoading } = usePortfolios();
  const createPortfolio = useCreatePortfolio();
  const deletePortfolio = useDeletePortfolio();
  const refreshPortfolio = useRefreshPortfolio();

  const handleCreatePortfolio = () => {
    if (newPortfolioName.trim()) {
      createPortfolio.mutate(
        {
          name: newPortfolioName,
          description: newPortfolioDescription || undefined,
        },
        {
          onSuccess: () => {
            setNewPortfolioName('');
            setNewPortfolioDescription('');
            setShowCreateForm(false);
          },
        }
      );
    }
  };

  const handleDeletePortfolio = (portfolioId: string) => {
    if (confirm('このポートフォリオを削除しますか？')) {
      deletePortfolio.mutate(portfolioId);
    }
  };

  const handleRefreshPortfolio = (portfolioId: string) => {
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 dark:text-white">ポートフォリオ管理</h1>
          <p className="text-gray-600 dark:text-gray-300">
            オプションポジションを管理し、損益とリスク指標を追跡します
          </p>
        </div>

        {/* 新規作成ボタン */}
        <div className="mb-6">
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            新しいポートフォリオを作成
          </Button>
        </div>

        {/* 作成フォーム */}
        {showCreateForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>新しいポートフォリオ</CardTitle>
              <CardDescription>ポートフォリオ名と説明を入力してください</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">ポートフォリオ名</Label>
                  <Input
                    id="name"
                    placeholder="例: メインポートフォリオ"
                    value={newPortfolioName}
                    onChange={(e) => setNewPortfolioName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="description">説明（オプション）</Label>
                  <Input
                    id="description"
                    placeholder="例: 長期保有用"
                    value={newPortfolioDescription}
                    onChange={(e) => setNewPortfolioDescription(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleCreatePortfolio}
                    disabled={!newPortfolioName.trim() || createPortfolio.isPending}
                  >
                    {createPortfolio.isPending ? '作成中...' : '作成'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewPortfolioName('');
                      setNewPortfolioDescription('');
                    }}
                  >
                    キャンセル
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* ポートフォリオリスト */}
        {portfolios && portfolios.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <Card key={portfolio.id} className="hover:shadow-lg transition">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="dark:text-white">{portfolio.name}</CardTitle>
                      {portfolio.description && (
                        <CardDescription className="dark:text-gray-300">
                          {portfolio.description}
                        </CardDescription>
                      )}
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRefreshPortfolio(portfolio.id)}
                        disabled={refreshPortfolio.isPending}
                      >
                        <RefreshCw className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeletePortfolio(portfolio.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* サマリー */}
                    {portfolio.summary ? (
                      <>
                        <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600 dark:text-gray-300">合計損益</span>
                            <div className="flex items-center gap-1">
                              {portfolio.summary.total_pnl >= 0 ? (
                                <TrendingUp className="w-4 h-4 text-green-600" />
                              ) : (
                                <TrendingDown className="w-4 h-4 text-red-600" />
                              )}
                              <span
                                className={`font-bold ${
                                  portfolio.summary.total_pnl >= 0
                                    ? 'text-green-600'
                                    : 'text-red-600'
                                }`}
                              >
                                ${portfolio.summary.total_pnl.toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-300">損益率</span>
                            <span
                              className={`font-bold ${
                                portfolio.summary.total_pnl_percent >= 0
                                  ? 'text-green-600'
                                  : 'text-red-600'
                              }`}
                            >
                              {portfolio.summary.total_pnl_percent >= 0 ? '+' : ''}
                              {portfolio.summary.total_pnl_percent.toFixed(2)}%
                            </span>
                          </div>
                        </div>

                        {/* Greeks */}
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-300">Delta:</span>
                            <span className="font-semibold dark:text-white">
                              {portfolio.summary.total_delta.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-300">Gamma:</span>
                            <span className="font-semibold dark:text-white">
                              {portfolio.summary.total_gamma.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-300">Theta:</span>
                            <span className="font-semibold dark:text-white">
                              {portfolio.summary.total_theta.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-300">Vega:</span>
                            <span className="font-semibold dark:text-white">
                              {portfolio.summary.total_vega.toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          ポジション数: {portfolio.summary.position_count}
                        </div>
                      </>
                    ) : (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        ポジションがありません
                      </p>
                    )}

                    <Link href={`/portfolio/${portfolio.id}`}>
                      <Button className="w-full" variant="outline">
                        詳細を見る
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-16">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-2 dark:text-white">
                ポートフォリオがありません
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                新しいポートフォリオを作成してオプションポジションの管理を始めましょう
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                最初のポートフォリオを作成
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
