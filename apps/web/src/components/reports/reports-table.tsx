'use client';

import { useQuery }
from '@tanstack/react-query';

import { api }
from '@/lib/api';

export default function ReportsTable() {
  const { data } = useQuery({
    queryKey: ['reports'],

    queryFn: async () => {
      const response =
        await api.get(
          '/reports',
        );

      return response.data;
    },
  });

  return (
    <div>
      {data?.map(
        (report: any) => (
          <div
            key={report._id}
          >
            {report.title}
          </div>
        ),
      )}
    </div>
  );
}