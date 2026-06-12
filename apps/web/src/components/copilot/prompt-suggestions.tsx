const suggestions = [
  'Review operations',
  'Generate report',
  'Check low stock',
  'Analyze suppliers',
];

export function PromptSuggestions({
  onSelect,
}: {
  onSelect: (
    prompt: string,
  ) => void;
}) {
  return (
    <div className="flex gap-2">
      {suggestions.map(
        (prompt) => (
          <button
            key={prompt}
            onClick={() =>
              onSelect(prompt)
            }
            className="border px-3 py-2 rounded"
          >
            {prompt}
          </button>
        ),
      )}
    </div>
  );
}