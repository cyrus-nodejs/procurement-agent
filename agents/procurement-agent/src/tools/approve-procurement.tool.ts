import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const ApproveProcurementSchema = z.object({
  taskId: z.string().describe("The unique identifier of the procurement task or purchase order to approve"),
});


export const approveProcurementTool = new FunctionTool<typeof ApproveProcurementSchema>({
  name: 'approve_procurement_task',

  description: 'Approve a procurement task after validation.',

  
  inputSchema: ApproveProcurementSchema,

 
  execute: async (args) => {
    const { taskId } = args;

    // Direct, safe execution to your downstream MCP client
    return await mcpClient.callTool('approve_procurement_task', {
      taskId,
    });
  },
});
