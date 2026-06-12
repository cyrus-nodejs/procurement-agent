'use client';

import useSWR from 'swr';

export default function ActivityFeed() {
  const {
    data,
  } = useSWR(
    `${process.env.NEXT_PUBLIC_API_URL}/agent-actions`,
    (url) =>
      fetch(url).then((r) =>
        r.json(),
      ),
  );

  return (
    <div className="space-y-3">
      {data?.map(
        (action: any) => (
          <div
            key={action._id}
            className="border rounded p-3"
          >
            <div>
              {
                action.action
              }
            </div>

            <div className="text-sm text-muted-foreground">
              {
                action.toolName
              }
            </div>
          </div>
        ),
      )}
    </div>
  );
}