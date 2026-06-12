interface Props {
  title: string;
  value: string | number;
}

export function KpiCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-xl border p-6 bg-background">
      <p className="text-sm text-muted-foreground">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
}