import { mcpClient }
from './mcp.client.js';

export async function
generateReport(
  summary: string,
  healthScore: number,
) {
  return mcpClient.callTool(
    'generate_operations_report',
    {
      summary,
      healthScore,
    },
  );
}