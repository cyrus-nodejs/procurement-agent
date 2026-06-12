import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';

export const inventoryTool = new FunctionTool({
  name: 'inventory_low_stock',

  description:
    'Retrieve products that are below their minimum stock threshold.',

  execute: async (_input: string) => {

    return await mcpClient.callTool('inventory_low_stock', {});
  },
});