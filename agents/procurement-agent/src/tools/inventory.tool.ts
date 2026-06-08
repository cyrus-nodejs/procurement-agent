import { mcpClient }
from './mcp.client.js';

export async function
inventoryLowStock() {
  return mcpClient.callTool(
    'inventory_low_stock',
  );
}

export async function
inventoryCheck() {
  return mcpClient.callTool(
    'inventory_check',
  );
}