import { FunctionTool } from '@google/adk';
import { mcpClient } from './mcp.client.js';

export const reportTool = new FunctionTool({
  name: 'generate_operations_report',

  description:
    'Generate an operational report summarizing inventory, procurement, and supplier insights.',

  execute: async () => {
    return await mcpClient.callTool(
      'generate_operations_report',
      {},
    );
  },
});