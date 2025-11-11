/**
 * ポートフォリオ管理カスタムフック
 */
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portfolioApi } from '@/lib/api/portfolio';
import { Portfolio, AddPositionRequest } from '@/lib/types';
import toast from 'react-hot-toast';

// すべてのポートフォリオを取得
export function usePortfolios() {
  return useQuery({
    queryKey: ['portfolios'],
    queryFn: () => portfolioApi.getPortfolios(),
    staleTime: 1000 * 60 * 5, // 5分
  });
}

// 特定のポートフォリオを取得
export function usePortfolio(portfolioId: string) {
  return useQuery({
    queryKey: ['portfolio', portfolioId],
    queryFn: () => portfolioApi.getPortfolio(portfolioId),
    enabled: !!portfolioId,
    staleTime: 1000 * 60 * 2, // 2分
  });
}

// ポートフォリオ作成
export function useCreatePortfolio() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ name, description }: { name: string; description?: string }) =>
      portfolioApi.createPortfolio(name, description),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      toast.success('ポートフォリオを作成しました');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail || 'ポートフォリオの作成に失敗しました';
      toast.error(errorMessage);
    },
  });
}

// ポートフォリオ削除
export function useDeletePortfolio() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (portfolioId: string) => portfolioApi.deletePortfolio(portfolioId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      toast.success('ポートフォリオを削除しました');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail || 'ポートフォリオの削除に失敗しました';
      toast.error(errorMessage);
    },
  });
}

// ポジション追加
export function useAddPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ portfolioId, position }: { portfolioId: string; position: AddPositionRequest }) =>
      portfolioApi.addPosition(portfolioId, position),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['portfolio', data.id] });
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      toast.success('ポジションを追加しました');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail || 'ポジションの追加に失敗しました';
      toast.error(errorMessage);
    },
  });
}

// ポジション削除
export function useRemovePosition() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ portfolioId, positionId }: { portfolioId: string; positionId: string }) =>
      portfolioApi.removePosition(portfolioId, positionId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['portfolio', data.id] });
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      toast.success('ポジションを削除しました');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail || 'ポジションの削除に失敗しました';
      toast.error(errorMessage);
    },
  });
}

// ポートフォリオ更新（価格とGreeks）
export function useRefreshPortfolio() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (portfolioId: string) => portfolioApi.refreshPortfolio(portfolioId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['portfolio', data.id] });
      toast.success('ポートフォリオを更新しました');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail || 'ポートフォリオの更新に失敗しました';
      toast.error(errorMessage);
    },
  });
}
