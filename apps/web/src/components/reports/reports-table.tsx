'use client';

import { useReports } from '@/hooks/useReports';

export default function ReportsTable() {
  const {
    reports,
    isLoading,
  } = useReports();

  if (isLoading) {
    return <div>Loading reports...</div>;
  }

  return (
    <div className="rounded-xl border bg-white">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">
              Title
            </th>

            <th className="p-3 text-left">
              Type
            </th>

            <th className="p-3 text-left">
              Generated
            </th>

            <th className="p-3 text-left">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {reports?.map(
            (report: any) => (
              <tr
                key={report._id}
                className="border-b"
              >
                <td className="p-3">
                  {report.title}
                </td>

                <td className="p-3">
                  {report.type}
                </td>

                <td className="p-3">
                  {new Date(
                    report.createdAt,
                  ).toLocaleString()}
                </td>

                <td className="p-3">
                  {report.status}
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}