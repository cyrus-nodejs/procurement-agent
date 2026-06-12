'use client';

import { useReports } from '@/hooks/useReports';

export default function ReportList() {
  const {
    reports,
  } = useReports();

  return (
    <div className="space-y-4">
      {reports?.map(
        (report: any) => (
          <div
            key={report._id}
            className="border rounded p-4"
          >
            <h3>
              {
                report.title
              }
            </h3>

            <p>
              {new Date(
                report.createdAt,
              ).toLocaleDateString()}
            </p>
          </div>
        ),
      )}
    </div>
  );
}