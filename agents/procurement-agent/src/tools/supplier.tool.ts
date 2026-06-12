import { mcpClient } from './mcp.client.js';
import {FunctionTool} from '@google/adk';
export const supplierTool =  new FunctionTool({
  name: 'rank_suppliers',

  description:
    'Analyze supplier performance and return supplier rankings.',

  execute: async () => {
    return await mcpClient.callTool(
      'rank_suppliers',
      {},
    );
  },
});