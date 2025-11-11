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
  Cell,
} from 'recharts';

interface VolumeComparisonChartProps {
  options: OptionData[];
  optionType: 'call' | 'put';
  underlyingPrice: number;
}

export function VolumeComparisonChart({ options, optionType, underlyingPrice }: VolumeComparisonChartProps) {
  // 出来高があるオプションのみを選択し、行使価格順にソート
  const data = options
    .filter(opt => opt.volume > 0)
    .sort((a, b) => a.strike - b.strike)
    .map(opt => ({
      strike: `$${opt.strike}`,
      strikeNum: opt.strike,
      volume: opt.volume,
      openInterest: opt.open_interest,
      inTheMoney: opt.in_the_money,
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
            label={{ value: '数量', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const itm = payload[0].payload.inTheMoney;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-bold">行使価格: {label}</p>
                    {payload.map((entry, index) => (
                      <p key={index} style={{ color: entry.color }} className="text-sm">
                        {entry.name}: {(entry.value as number).toLocaleString()}
                      </p>
                    ))}
                    <p className={`text-xs mt-1 ${itm ? 'text-yellow-600' : 'text-gray-600'}`}>
                      {itm ? 'イン・ザ・マネー' : 'アウト・オブ・ザ・マネー'}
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
          <Bar dataKey="volume" name="出来高">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.inTheMoney ? '#fbbf24' : '#3b82f6'}
              />
            ))}
          </Bar>
          <Bar dataKey="openInterest" fill="#10b981" name="建玉" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
