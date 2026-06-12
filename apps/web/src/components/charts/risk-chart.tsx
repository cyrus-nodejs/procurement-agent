'use client';

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export function RiskChart({
  data,
}: {
  data: any[];
}) {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}
    >
      <PieChart>
        <Pie
          data={data}
          dataKey="count"
          nameKey="risk"
        />

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}