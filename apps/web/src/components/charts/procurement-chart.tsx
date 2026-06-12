'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export function ProcurementChart({
  data,
}: {
  data: any[];
}) {
  return (
    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <AreaChart data={data}>
        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Area dataKey="cost" />
      </AreaChart>
    </ResponsiveContainer>
  );
}