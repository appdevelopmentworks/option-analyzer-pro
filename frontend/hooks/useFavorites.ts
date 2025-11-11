/**
 * お気に入り管理カスタムフック
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { favoriteApi } from '@/lib/api/favorites';

export function useFavorites() {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: () => favoriteApi.getFavorites(),
    staleTime: 1000 * 60 * 5, // 5分
  });
}

export function useAddFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticker, name }: { ticker: string; name?: string }) =>
      favoriteApi.addFavorite(ticker, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
}

export function useRemoveFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (ticker: string) => favoriteApi.removeFavorite(ticker),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
}

export function useClearFavorites() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => favoriteApi.clearFavorites(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
}
