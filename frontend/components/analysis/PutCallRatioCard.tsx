'use client';

import { Card } from '@/components/ui/card';
import { PutCallRatio } from '@/lib/types';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  BarChart3,
  Users,
} from 'lucide-react';

interface PutCallRatioCardProps {
  data: PutCallRatio;
}

export function PutCallRatioCard({ data }: PutCallRatioCardProps) {
  // センチメントに基づいて色とアイコンを決定
  const getSentimentConfig = () => {
    if (data.sentiment === 'bullish') {
      return {
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        icon: TrendingUp,
        label: '強気',
        description: 'コールオプションの需要が高い',
      };
    } else if (data.sentiment === 'bearish') {
      return {
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        icon: TrendingDown,
        label: '弱気',
        description: 'プットオプションの需要が高い',
      };
    } else {
      return {
        color: 'text-gray-600',
        bgColor: 'bg-gray-50',
        borderColor: 'border-gray-200',
        icon: Minus,
        label: '中立',
        description: 'バランスが取れている',
      };
    }
  };

  const getStrengthLabel = () => {
    const strengthMap = {
      weak: '弱い',
      moderate: '中程度',
      strong: '強い',
    };
    return strengthMap[data.sentiment_strength];
  };

  const sentimentConfig = getSentimentConfig();
  const SentimentIcon = sentimentConfig.icon;

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* ヘッダー */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5" />
              プットコールレシオ分析
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {data.ticker} - {data.expiration}
            </p>
          </div>

          {/* センチメントバッジ */}
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 ${sentimentConfig.bgColor} ${sentimentConfig.borderColor}`}
          >
            <SentimentIcon className={`w-5 h-5 ${sentimentConfig.color}`} />
            <div className="text-right">
              <div className={`font-bold ${sentimentConfig.color}`}>
                {sentimentConfig.label}
              </div>
              <div className="text-xs text-gray-600">
                {getStrengthLabel()}
              </div>
            </div>
          </div>
        </div>

        {/* メインレシオ */}
        <div className="grid grid-cols-2 gap-4">
          {/* 出来高ベースのレシオ */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="w-4 h-4" />
              出来高レシオ
            </div>
            <div className="text-3xl font-bold">{data.volume_ratio.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">
              プット: {data.put_volume.toLocaleString()} / コール:{' '}
              {data.call_volume.toLocaleString()}
            </div>
          </div>

          {/* 建玉ベースのレシオ */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              建玉レシオ
            </div>
            <div className="text-3xl font-bold">
              {data.open_interest_ratio.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              プット: {data.put_open_interest.toLocaleString()} / コール:{' '}
              {data.call_open_interest.toLocaleString()}
            </div>
          </div>
        </div>

        {/* ATMレシオ */}
        {data.atm_volume_ratio !== null && (
          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">
                  ATMオプション出来高レシオ
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  原資産価格の±5%以内のオプション
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {data.atm_volume_ratio.toFixed(2)}
                </div>
                <div className="text-xs text-muted-foreground">
                  P: {data.atm_put_volume.toLocaleString()} / C:{' '}
                  {data.atm_call_volume.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 解釈ガイド */}
        <div className="pt-4 border-t space-y-2">
          <div className="text-sm font-medium">市場センチメント解釈</div>
          <div className="text-sm text-muted-foreground">
            {sentimentConfig.description}
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs mt-3">
            <div className="p-2 bg-green-50 border border-green-200 rounded">
              <div className="font-medium text-green-700">PCR &lt; 0.7</div>
              <div className="text-green-600">強気</div>
            </div>
            <div className="p-2 bg-gray-50 border border-gray-200 rounded">
              <div className="font-medium text-gray-700">0.7 - 1.0</div>
              <div className="text-gray-600">中立</div>
            </div>
            <div className="p-2 bg-red-50 border border-red-200 rounded">
              <div className="font-medium text-red-700">PCR &gt; 1.0</div>
              <div className="text-red-600">弱気</div>
            </div>
          </div>
        </div>

        {/* 統計情報 */}
        <div className="pt-4 border-t grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">総出来高</div>
            <div className="font-medium">{data.total_volume.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-muted-foreground">総建玉</div>
            <div className="font-medium">
              {data.total_open_interest.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
