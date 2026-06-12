import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';

export const recommendProcurementPlanTool = new FunctionTool({
  name: 'recommend_procurement_plan',

  description:
    'Generate an AI procurement plan using inventory levels, demand forecasts and supplier rankings.',

  execute: async (_input: string) => {
    return await mcpClient.callTool('recommend_procurement_plan', {});
  },
});