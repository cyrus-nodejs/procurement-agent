'use client';

import useSWR from 'swr';

export default function SupplierRankingTable() {
  const {
    data,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/supplier-intelligence/rankings`,
    (url) =>
      fetch(url).then((r) =>
        r.json(),
      ),
  );

  return (
    <table className="w-full">
      <thead>
        <tr>
          <th>Supplier</th>
          <th>Score</th>
        </tr>
      </thead>

      <tbody>
        {data?.map(
          (supplier: any) => (
            <tr
              key={
                supplier.supplierId
              }
            >
              <td>
                {
                  supplier.name
                }
              </td>

              <td>
                {
                  supplier.score
                }
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  );
}