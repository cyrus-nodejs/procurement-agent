'use client';

import useSWR from 'swr';

export default function RiskHeatmap() {
  const { data } =
    useSWR(
      `${process.env.NEXT_PUBLIC_API_URL}/risk`,
      (url) =>
        fetch(url).then((r) =>
          r.json(),
        ),
    );

  return (
    <div className="rounded-xl border p-6">
      <h2 className="text-xl font-bold mb-4">
        Procurement Risk Center
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th>Product</th>
            <th>Risk</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {data?.map(
            (risk: any) => (
              <tr
                key={
                  risk.productId
                }
              >
                <td>
                  {
                    risk.productName
                  }
                </td>

                <td>
                  {
                    risk.riskLevel
                  }
                </td>

                <td>
                  {risk.score}
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}