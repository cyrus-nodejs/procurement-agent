'use client';

export function ReasoningPanel({
  reasoning,
}: {
  reasoning: string[];
}) {
  return (
    <div className="rounded-xl border p-4">
      <h3 className="font-semibold mb-3">
        Agent Reasoning
      </h3>

      <ul className="space-y-2">
        {reasoning.map(
          (
            step,
            index,
          ) => (
            <li key={index}>
              {index + 1}. {step}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}