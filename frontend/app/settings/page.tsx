'use client';

import { useEffect, useState } from 'react';
import { useSettings, useUpdateSettings, useResetSettings } from '@/hooks/useSettings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Settings } from '@/lib/types';

export default function SettingsPage() {
  const { data: settings, isLoading } = useSettings();
  const updateSettings = useUpdateSettings();
  const resetSettings = useResetSettings();

  const [formData, setFormData] = useState<Settings | null>(null);

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      updateSettings.mutate(formData);
    }
  };

  const handleReset = () => {
    if (confirm('設定をデフォルト値にリセットしますか？')) {
      resetSettings.mutate();
    }
  };

  if (isLoading || !formData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
        <div className="max-w-4xl mx-auto">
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
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 dark:text-white">設定</h1>
          <p className="text-gray-600 dark:text-gray-300">
            オプション理論価格計算のパラメータをカスタマイズします
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>計算パラメータ</CardTitle>
              <CardDescription>
                理論価格計算に使用するパラメータを設定します
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="riskFreeRate">
                  無リスク金利 (%)
                  <span className="ml-2 text-xs text-gray-500">
                    現在の値: {(formData.risk_free_rate * 100).toFixed(3)}%
                  </span>
                </Label>
                <Input
                  id="riskFreeRate"
                  type="number"
                  step="0.001"
                  value={formData.risk_free_rate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      risk_free_rate: parseFloat(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  米国債利回りを参考に設定してください（例: 0.04478 = 4.478%）
                </p>
              </div>

              <div>
                <Label htmlFor="volatilityPeriod">
                  ボラティリティ計算期間 (日)
                  <span className="ml-2 text-xs text-gray-500">
                    現在の値: {formData.volatility_period}日
                  </span>
                </Label>
                <Input
                  id="volatilityPeriod"
                  type="number"
                  min="5"
                  max="100"
                  value={formData.volatility_period}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      volatility_period: parseInt(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  ヒストリカルボラティリティの計算期間（推奨: 20-30日）
                </p>
              </div>

              <div>
                <Label htmlFor="binomialSteps">
                  二項ツリーのステップ数
                  <span className="ml-2 text-xs text-gray-500">
                    現在の値: {formData.binomial_steps}
                  </span>
                </Label>
                <Input
                  id="binomialSteps"
                  type="number"
                  min="10"
                  max="500"
                  value={formData.binomial_steps}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      binomial_steps: parseInt(e.target.value),
                    })
                  }
                />
                <p className="text-xs text-gray-500 mt-1">
                  アメリカンオプション計算の精度（推奨: 100-200、多いほど精度向上）
                </p>
              </div>

              <div>
                <Label htmlFor="defaultOptionType">
                  デフォルトオプションタイプ
                </Label>
                <Select
                  id="defaultOptionType"
                  value={formData.default_option_type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      default_option_type: e.target.value,
                    })
                  }
                >
                  <option value="call">コール (Call)</option>
                  <option value="put">プット (Put)</option>
                </Select>
              </div>

              <div>
                <Label htmlFor="theme">テーマ</Label>
                <Select
                  id="theme"
                  value={formData.theme}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      theme: e.target.value,
                    })
                  }
                >
                  <option value="light">ライト</option>
                  <option value="dark">ダーク</option>
                </Select>
                <p className="text-xs text-gray-500 mt-1">
                  設定を保存すると、テーマが即座に適用されます
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>設定の保存</CardTitle>
              <CardDescription>
                変更を保存するか、デフォルト値にリセットします
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Button type="submit" disabled={updateSettings.isPending}>
                {updateSettings.isPending ? '保存中...' : '変更を保存'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                disabled={resetSettings.isPending}
              >
                {resetSettings.isPending ? 'リセット中...' : 'デフォルトに戻す'}
              </Button>
            </CardContent>
          </Card>

          {updateSettings.isSuccess && (
            <div className="mt-4 p-4 bg-green-50 text-green-800 rounded-lg">
              ✅ 設定を保存しました
            </div>
          )}

          {resetSettings.isSuccess && (
            <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg">
              ✅ 設定をデフォルト値にリセットしました
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
