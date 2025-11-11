'use client';

import { OptionData } from '@/lib/types';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';

interface IVSmileChartProps {
  calls: OptionData[];
  puts: OptionData[];
  underlyingPrice: number;
}

export function IVSmileChart({ calls, puts, underlyingPrice }: IVSmileChartProps) {
  // データを整形（行使価格順にソート）
  const callData = calls
    .filter(opt => opt.implied_volatility > 0)
    .map(opt => ({
      strike: opt.strike,
      iv: opt.implied_volatility * 100,
    }))
    .sort((a, b) => a.strike - b.strike);

  const putData = puts
    .filter(opt => opt.implied_volatility > 0)
    .map(opt => ({
      strike: opt.strike,
      iv: opt.implied_volatility * 100,
    }))
    .sort((a, b) => a.strike - b.strike);

  // データを結合（全ての行使価格を含む）
  const allStrikes = Array.from(
    new Set([...callData.map(d => d.strike), ...putData.map(d => d.strike)])
  ).sort((a, b) => a - b);

  const combinedData = allStrikes.map(strike => {
    const callIV = callData.find(d => d.strike === strike)?.iv;
    const putIV = putData.find(d => d.strike === strike)?.iv;
    return {
      strike,
      callIV,
      putIV,
    };
  });

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={combinedData}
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
            label={{ value: '行使価格 ($)', position: 'insideBottom', offset: -10 }}
          />
          <YAxis
            label={{ value: 'インプライドボラティリティ (%)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
                    <p className="font-bold">行使価格: ${label}</p>
                    {payload.map((entry, index) => (
                      <p key={index} style={{ color: entry.color }} className="text-sm">
                        {entry.name}: {entry.value ? `${(entry.value as number).toFixed(2)}%` : 'N/A'}
                      </p>
                    ))}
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
            x={underlyingPrice}
            stroke="green"
            strokeDasharray="5 5"
            label={{ value: 'ATM', position: 'top' }}
          />
          <Line
            type="monotone"
            dataKey="callIV"
            stroke="#3b82f6"
            name="コールIV"
            strokeWidth={2}
            dot={{ r: 4 }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="putIV"
            stroke="#ef4444"
            name="プットIV"
            strokeWidth={2}
            dot={{ r: 4 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
