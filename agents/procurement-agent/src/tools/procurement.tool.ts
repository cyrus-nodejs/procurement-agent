import { mcpClient }
from './mcp.client.js';

export async function
createProcurementTask(
  payload: any,
) {
  return mcpClient.callTool(
    'create_procurement_task',
    payload,
  );
}