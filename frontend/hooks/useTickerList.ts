/**
 * 銘柄リスト取得カスタムフック
 */
import { useQuery } from '@tanstack/react-query';
import { tickerApi, GetTickerListParams } from '@/lib/api/tickers';

export function useTickerList(params: GetTickerListParams) {
  return useQuery({
    queryKey: ['tickers', params],
    queryFn: () => tickerApi.getTickerList(params),
    staleTime: 1000 * 60 * 60, // 1時間
    cacheTime: 1000 * 60 * 60 * 24, // 24時間
  });
}

export function useTickerSearch(query: string, sources: string[] = ['sp500'], sector?: string) {
  return useQuery({
    queryKey: ['tickers', 'search', query, sources, sector],
    queryFn: () => tickerApi.searchTickers(query, sources, sector),
    enabled: query.length > 0,
    staleTime: 1000 * 60 * 5, // 5分
  });
}

export function useSectors(source: string = 'sp500') {
  return useQuery({
    queryKey: ['sectors', source],
    queryFn: () => tickerApi.getSectors(source),
    staleTime: 1000 * 60 * 60, // 1時間
  });
}
