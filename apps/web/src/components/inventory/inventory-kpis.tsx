'use client';

import { useInventory } from '@/hooks/useInventory';

export default function InventoryKpis() {
  const {
    inventory,
    isLoading,
  } = useInventory();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const totalProducts =
    inventory?.length ?? 0;

  const lowStockCount =
    inventory?.filter(
      (item: any) =>
        item.currentStock <=
        item.minimumStock,
    ).length ?? 0;

  const totalStock =
    inventory?.reduce(
      (
        sum: number,
        item: any,
      ) =>
        sum +
        item.currentStock,
      0,
    ) ?? 0;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="rounded-xl border p-4">
        <p>Total Products</p>

        <h2 className="text-2xl font-bold">
          {totalProducts}
        </h2>
      </div>

      <div className="rounded-xl border p-4">
        <p>Low Stock Items</p>

        <h2 className="text-2xl font-bold">
          {lowStockCount}
        </h2>
      </div>

      <div className="rounded-xl border p-4">
        <p>Total Stock</p>

        <h2 className="text-2xl font-bold">
          {totalStock}
        </h2>
      </div>
    </div>
  );
}