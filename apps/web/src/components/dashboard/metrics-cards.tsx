'use client';

import { useQuery }
from '@tanstack/react-query';

import { api }
from '@/lib/api';

export default function MetricsCards() {
  const { data } = useQuery({
    queryKey: ['dashboard'],

    queryFn: async () => {
      const inventory =
        await api.get(
          '/inventory',
        );

      const procurement =
        await api.get(
          '/procurement',
        );

      const reports =
        await api.get(
          '/reports',
        );

      return {
        inventory:
          inventory.data.length,

        procurement:
          procurement.data.length,

        reports:
          reports.data.length,
      };
    },
  });

  return (
    <div
      className="
      grid
      grid-cols-3
      gap-4
    "
    >
      <div>
        Products:
        {data?.inventory}
      </div>

      <div>
        Tasks:
        {data?.procurement}
      </div>

      <div>
        Reports:
        {data?.reports}
      </div>
    </div>
  );
}