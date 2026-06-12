'use client';

interface Props {
  actions: {
    timestamp: string;

    tool: string;

    status: string;
  }[];
}

export function ToolExecutionFeed({
  actions,
}: Props) {
  return (
    <div className="space-y-3">
      {actions.map(
        (
          action,
          index,
        ) => (
          <div
            key={index}
            className="border-l-4 pl-4"
          >
            <div>
              {action.tool}
            </div>

            <div className="text-sm">
              {
                action.status
              }
            </div>

            <div className="text-xs">
              {
                action.timestamp
              }
            </div>
          </div>
        ),
      )}
    </div>
  );
}