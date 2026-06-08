import { mcpClient}
from './mcp.client.js';

export async function
forecastStockout(
  currentStock: number,
  averageDailySales: number,
) {
  return mcpClient.callTool(
    'forecast_stockout',
    {
      currentStock,
      averageDailySales,
    },
  );
}