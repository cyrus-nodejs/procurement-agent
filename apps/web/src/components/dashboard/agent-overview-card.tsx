export function AgentOverviewCard() {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="font-bold">
        Agent Status
      </h3>

      <p>
        MCP Connected
      </p>

      <p>
        ADK Active
      </p>

      <p>
        Redis Online
      </p>

      <p>
        MongoDB Connected
      </p>
    </div>
  );
}