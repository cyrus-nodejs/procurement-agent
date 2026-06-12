import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const ProcurementSchema = z.object({
  products: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().positive(),
    })
  ),
});

export const procurementTool = new FunctionTool({
  name: 'create_procurement_tasks',

  description:
    'Create procurement tasks for products requiring replenishment.',

  execute: async (input: string) => {
    let parsed: unknown;

    try {
      parsed = JSON.parse(input);
    } catch {
      throw new Error('Invalid JSON input to create_procurement_tasks');
    }

    const { products } = ProcurementSchema.parse(parsed);

    return await mcpClient.callTool('create_procurement_tasks', {
      products,
    });
  },
});