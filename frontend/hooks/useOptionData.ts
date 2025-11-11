/**
 * オプションデータ取得カスタムフック
 */
import { useQuery, useMutation } from '@tanstack/react-query';
import { optionApi, GetOptionChainParams, CalculateOptionParams } from '@/lib/api/options';

export function useOptionChain(params: GetOptionChainParams) {
  return useQuery({
    queryKey: ['options', params.ticker, params.expiration],
    queryFn: () => optionApi.getOptionChain(params),
    enabled: !!params.ticker,
    staleTime: 1000 * 60 * 5, // 5分
    retry: 1, // レート制限を考慮して再試行を1回に制限
  });
}

export function useCalculateOption() {
  return useMutation({
    mutationFn: (params: CalculateOptionParams) => optionApi.calculateOptionPrice(params),
  });
}

export function useHistoricalVolatility(ticker: string, period: number = 20, days: number = 35) {
  return useQuery({
    queryKey: ['volatility', ticker, period, days],
    queryFn: () => optionApi.getHistoricalVolatility(ticker, period, days),
    enabled: !!ticker,
    staleTime: 1000 * 60 * 15, // 15分
  });
}

export function useAvailableExpirations(ticker: string) {
  return useQuery({
    queryKey: ['expirations', ticker],
    queryFn: () => optionApi.getAvailableExpirations(ticker),
    enabled: !!ticker,
    staleTime: 1000 * 60 * 60, // 1時間
    retry: 1, // レート制限を考慮して再試行を1回に制限
  });
}

export function usePutCallRatio(params: GetOptionChainParams) {
  return useQuery({
    queryKey: ['put-call-ratio', params.ticker, params.expiration],
    queryFn: () => optionApi.getPutCallRatio(params),
    enabled: !!params.ticker,
    staleTime: 1000 * 60 * 5, // 5分
    retry: 1, // レート制限を考慮して再試行を1回に制限
  });
}
