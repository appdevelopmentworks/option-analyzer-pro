'use client';

import { OptionData } from '@/lib/types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface PriceComparisonChartProps {
  options: OptionData[];
  optionType: 'call' | 'put';
}

export function PriceComparisonChart({ options, optionType }: PriceComparisonChartProps) {
  // ITMオプションを含む主要なオプションを選択（最大15個）
  const data = options
    .filter(opt => opt.theoretical_price && opt.last_price > 0)
    .sort((a, b) => b.volume - a.volume) // 出来高順
    .slice(0, 15)
    .sort((a, b) => a.strike - b.strike) // 行使価格順
    .map(opt => ({
      strike: `$${opt.strike}`,
      marketPrice: opt.last_price,
      theoreticalPrice: opt.theoretical_price || 0,
      difference: opt.price_difference || 0,
    }));

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="strike"
            label={{ value: '行使価格', position: 'insideBottom', offset: -10 }}
          />
          <YAxis
            label={{ value: '価格 ($)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const diff = payload[0].payload.difference;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-bold">行使価格: {label}</p>
                    {payload.map((entry, index) => (
                      <p key={index} style={{ color: entry.color }} className="text-sm">
                        {entry.name}: ${(entry.value as number).toFixed(2)}
                      </p>
                    ))}
                    <p className={`text-sm font-semibold mt-1 ${diff < 0 ? 'text-green-600' : 'text-red-600'}`}>
                      差額: ${Math.abs(diff).toFixed(2)} {diff < 0 ? '(割安)' : '(割高)'}
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend
            verticalAlign="top"
            align="right"
            wrapperStyle={{ paddingBottom: '20px' }}
          />
          <Bar dataKey="marketPrice" fill="#3b82f6" name="市場価格" />
          <Bar dataKey="theoreticalPrice" fill="#10b981" name="理論価格" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
