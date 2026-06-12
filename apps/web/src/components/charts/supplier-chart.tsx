'use client';

import {
  PieChart,
  Pie,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

export function SupplierChart({
  data,
}: {
  data: any[];
}) {
  return (
    <ResponsiveContainer
      width="100%"
      height={350}
    >
      <PieChart>
        <Pie
          data={data}
          dataKey="score"
          nameKey="name"
        />

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}