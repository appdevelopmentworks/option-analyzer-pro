/**
 * データエクスポートカスタムフック
 */
import { useMutation } from '@tanstack/react-query';
import { exportApi, ExportOptionChainParams } from '@/lib/api/export';
import toast from 'react-hot-toast';

export function useExportOptionChain() {
  return useMutation({
    mutationFn: async (params: ExportOptionChainParams) => {
      const blob = await exportApi.exportOptionChainCSV(params);

      // ファイル名を生成
      const optionType = params.option_type || 'both';
      const expiration = params.expiration || 'all';
      const filename = `${params.ticker}_${expiration}_${optionType}.csv`;

      // ダウンロード
      exportApi.downloadCSV(blob, filename);

      return { filename };
    },
    onSuccess: (data) => {
      toast.success(`${data.filename} をダウンロードしました`);
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.detail ||
                          error?.message ||
                          'エクスポートに失敗しました';
      toast.error(errorMessage);
    },
  });
}
