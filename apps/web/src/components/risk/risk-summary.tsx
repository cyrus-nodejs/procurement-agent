interface Props {
  high: number;
  medium: number;
  low: number;
}

export function RiskSummary({
  high,
  medium,
  low,
}: Props) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div>
        High: {high}
      </div>

      <div>
        Medium: {medium}
      </div>

      <div>
        Low: {low}
      </div>
    </div>
  );
}