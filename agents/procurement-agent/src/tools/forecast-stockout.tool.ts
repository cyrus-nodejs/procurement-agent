import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const ForecastStockoutSchema = z.object({
  productId: z.string().describe("The unique product database identifier to analyze for stockout risk"),
});


export const forecastStockoutTool = new FunctionTool<typeof ForecastStockoutSchema>({
  name: 'forecast_stockout',

  description: 'Estimate remaining days before inventory depletion for a product.',

  
  inputSchema: ForecastStockoutSchema,

 
  execute: async (args) => {
    const { productId } = args;

    
    return await mcpClient.callTool('forecast_stockout', {
      productId,
    });
  },
});
