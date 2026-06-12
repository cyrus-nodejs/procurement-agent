interface Props {
  supplier: string;
  quantity: number;
  risk: string;
}

export function RecommendationCard({
  supplier,
  quantity,
  risk,
}: Props) {
  return (
    <div className="rounded-xl border p-4">
      <h3 className="font-bold">
        Recommended Supplier
      </h3>

      <p>{supplier}</p>

      <p>
        Order Qty:
        {quantity}
      </p>

      <p>
        Risk:
        {risk}
      </p>
    </div>
  );
}