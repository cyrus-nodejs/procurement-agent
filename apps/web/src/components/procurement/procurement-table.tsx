'use client';

import { useProcurement } from '@/hooks/useProcurement';

export default function ProcurementTable() {
  const {
    tasks,
    isLoading,
  } = useProcurement();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Product</th>
          <th>Quantity</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {tasks?.map(
          (task: any) => (
            <tr key={task._id}>
              <td>
                {
                  task.productName
                }
              </td>

              <td>
                {
                  task.quantity
                }
              </td>

              <td>
                {
                  task.status
                }
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}