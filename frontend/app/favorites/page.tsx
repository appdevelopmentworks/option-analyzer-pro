'use client';

import Link from 'next/link';
import { useFavorites, useRemoveFavorite, useClearFavorites } from '@/hooks/useFavorites';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function FavoritesPage() {
  const { data: favoritesData, isLoading } = useFavorites();
  const removeFavorite = useRemoveFavorite();
  const clearFavorites = useClearFavorites();

  const handleRemove = (ticker: string) => {
    if (confirm(`${ticker}をお気に入りから削除しますか？`)) {
      removeFavorite.mutate(ticker);
    }
  };

  const handleClearAll = () => {
    if (confirm('すべてのお気に入りを削除しますか？')) {
      clearFavorites.mutate();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">お気に入り銘柄</h1>
            <p className="text-gray-600">
              よく見る銘柄を保存して、すぐにアクセスできます
            </p>
          </div>
          <div className="space-x-2">
            <Link href="/analyze">
              <Button>銘柄を追加</Button>
            </Link>
            {favoritesData && favoritesData.count > 0 && (
              <Button onClick={handleClearAll} variant="outline">
                すべて削除
              </Button>
            )}
          </div>
        </div>

        {isLoading && (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500">読み込み中...</p>
            </CardContent>
          </Card>
        )}

        {favoritesData && favoritesData.count === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">
                お気に入り銘柄がありません
              </h3>
              <p className="text-gray-600 mb-6">
                分析ページから銘柄を追加してください
              </p>
              <Link href="/analyze">
                <Button>銘柄を追加</Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {favoritesData && favoritesData.count > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoritesData.favorites.map((fav) => (
              <Card key={fav.ticker} className="hover:shadow-lg transition">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl">{fav.ticker}</CardTitle>
                      <CardDescription className="mt-1">
                        {fav.name}
                      </CardDescription>
                    </div>
                    <button
                      onClick={() => handleRemove(fav.ticker)}
                      className="text-gray-400 hover:text-red-500 transition"
                      title="削除"
                    >
                      ❌
                    </button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-xs text-gray-500 mb-4">
                    追加日時:{' '}
                    {new Date(fav.added_at).toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                  <Link href={`/analyze?ticker=${fav.ticker}`}>
                    <Button className="w-full">分析する</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
