import MetricsCards
from '@/components/dashboard/metrics-cards';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Operations Dashboard
      </h1>

      <MetricsCards />
    </div>
  );
}