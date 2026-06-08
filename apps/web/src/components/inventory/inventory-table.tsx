'use client';

import { useQuery }
from '@tanstack/react-query';

import { api }
from '@/lib/api';

export default function InventoryTable() {
  const { data } = useQuery({
    queryKey: ['inventory'],

    queryFn: async () => {
      const response =
        await api.get(
          '/inventory',
        );

      return response.data;
    },
  });

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Stock</th>
          <th>Minimum</th>
        </tr>
      </thead>

      <tbody>
        {data?.map(
          (item: any) => (
            <tr key={item._id}>
              <td>
                {item.name}
              </td>

              <td>
                {
                  item.currentStock
                }
              </td>

              <td>
                {
                  item.minimumStock
                }
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}