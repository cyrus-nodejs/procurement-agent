import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const ForecastSchema = z.object({
  currentStock: z.number(),
  averageDailySales: z.number(),
});

export const forecastTool = new FunctionTool({
  name: 'generate_forecast',

  description:
    'Generate stock depletion forecasts and reorder recommendations.',

  execute: async (input: string) => {
    let parsed: unknown;

    try {
      parsed = JSON.parse(input);
    } catch {
      throw new Error('Invalid JSON input to generate_forecast');
    }

    const { currentStock, averageDailySales } =
      ForecastSchema.parse(parsed);

    return await mcpClient.callTool('generate_forecast', {
      currentStock,
      averageDailySales,
    });
  },
});