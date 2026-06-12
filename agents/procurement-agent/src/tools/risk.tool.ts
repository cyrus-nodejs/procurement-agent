import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const RiskSchema = z.object({
  productId: z.string(),
});

export const riskTool = new FunctionTool({
  name: 'assess_procurement_risk',

  description:
    'Assess procurement risk for a specific product.',

  execute: async (input: string) => {
    let parsed: unknown;

    try {
      parsed = JSON.parse(input);
    } catch {
      throw new Error('Invalid JSON input to assess_procurement_risk');
    }

    const { productId } = RiskSchema.parse(parsed);

    return await mcpClient.callTool('assess_procurement_risk', {
      productId,
    });
  },
});