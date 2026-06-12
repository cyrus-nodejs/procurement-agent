import InventoryKpis
from '@/components/inventory/inventory-kpis';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <InventoryKpis />

      <div>
        Charts
      </div>

      <div>
        Recent Procurement Tasks
      </div>

      <div>
        Risk Alerts
      </div>
    </div>
  );
}