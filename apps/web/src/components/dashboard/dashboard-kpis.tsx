import { KpiCard } from './kpi-card';

export function DashboardKpis() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <KpiCard
        title="Low Stock"
        value={12}
      />

      <KpiCard
        title="High Risk"
        value={4}
      />

      <KpiCard
        title="Pending Procurement"
        value={8}
      />

      <KpiCard
        title="Suppliers"
        value={22}
      />
    </div>
  );
}