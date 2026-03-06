'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

interface LineChartProps {
  data: { name: string; value: number }[]
  height?: number
  color?: string
  target?: number
  unit?: string
}

export function SimpleLineChart({ data, height = 160, color = '#6366f1', target, unit }: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(value) => [`${value}${unit ? ' ' + unit : ''}`, 'Valor']}
          contentStyle={{
            fontSize: 12,
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}
        />
        {target && (
          <ReferenceLine
            y={target}
            stroke="#22c55e"
            strokeDasharray="4 4"
            label={{ value: 'Meta', fill: '#22c55e', fontSize: 11 }}
          />
        )}
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={{ r: 3, fill: color, strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
