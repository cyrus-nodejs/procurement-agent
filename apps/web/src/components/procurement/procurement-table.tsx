'use client';

import { useQuery }
from '@tanstack/react-query';

import { api }
from '@/lib/api';

export default function ProcurementTable() {
  const { data } = useQuery({
    queryKey: ['procurement'],

    queryFn: async () => {
      const response =
        await api.get(
          '/procurement',
        );

      return response.data;
    },
  });

  return (
    <div>
      {data?.map(
        (task: any) => (
          <div
            key={task._id}
          >
            {task.reason}
          </div>
        ),
      )}
    </div>
  );
}