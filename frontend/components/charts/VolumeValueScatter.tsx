'use client';

import { OptionData } from '@/lib/types';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';

interface VolumeValueScatterProps {
  options: OptionData[];
  optionType: 'call' | 'put';
}

export function VolumeValueScatter({ options, optionType }: VolumeValueScatterProps) {
  // データを整形
  const data = options
    .filter(opt => opt.theoretical_ratio && opt.volume > 0)
    .map(opt => ({
      volume: opt.volume,
      valueRatio: opt.theoretical_ratio || 0,
      strike: opt.strike,
      name: `$${opt.strike}`,
    }));

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="volume"
            name="出来高"
            label={{ value: '出来高', position: 'insideBottom', offset: -10 }}
          />
          <YAxis
            type="number"
            dataKey="valueRatio"
            name="理論価格比率"
            label={{ value: '理論価格比率 (%)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-bold">行使価格: ${data.strike}</p>
                    <p className="text-sm">出来高: {data.volume.toLocaleString()}</p>
                    <p className="text-sm">理論比率: {data.valueRatio.toFixed(1)}%</p>
                    {data.valueRatio > 100 && (
                      <p className="text-green-600 text-xs font-semibold mt-1">
                        割安の可能性あり
                      </p>
                    )}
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
          <ReferenceLine
            y={100}
            stroke="red"
            strokeDasharray="3 3"
            label={{ value: '理論価格 = 市場価格', position: 'right' }}
          />
          <Scatter
            name={`${optionType === 'call' ? 'コール' : 'プット'}オプション`}
            data={data}
            fill={optionType === 'call' ? '#3b82f6' : '#ef4444'}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
