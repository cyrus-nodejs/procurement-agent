import { DashboardKpis } from '@/components/dashboard/dashboard-kpis';
import InventoryTable from '@/components/inventory/inventory-table';
import ProcurementTable from '@/components/procurement/procurement-table';
import { AgentOverviewCard } from '@/components/dashboard/agent-overview-card';

export default function Home() {
  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-bold">
        Procurement Intelligence Platform
      </h1>

      <DashboardKpis />

      <AgentOverviewCard />

      <div className="grid grid-cols-2 gap-6">
        <InventoryTable />

        <ProcurementTable />
      </div>
    </main>
  );
}