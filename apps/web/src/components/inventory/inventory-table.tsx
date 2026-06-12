'use client';

import { useInventory } from '@/hooks/useInventory';

export default function InventoryTable() {
  const {
    inventory,
    isLoading,
  } = useInventory();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Name</th>
          <th>Stock</th>
          <th>Minimum</th>
        </tr>
      </thead>

      <tbody>
        {inventory?.map(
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