import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

import {
  registerInventoryTools,
}
from './tools/inventory.tool.js';
import {
  registerForecastTools,
}
from './tools/forecasting.tool.js'

import { registerProcurementTools } from './tools/procurement.tool.js';
import { registerReportingTools } from './tools/reporting.tool.js';
import { registerAuditTools } from './tools/audit.tool.js';

export async function createServer() {
  const server = new McpServer({
    name:
      process.env.MCP_SERVER_NAME ??
      'procurement-mcp',

    version:
      process.env.MCP_SERVER_VERSION ??
      '1.0.0',
  });

  registerInventoryTools(server);


   registerForecastTools(server);

  registerProcurementTools(server);
  registerReportingTools(server);
  registerAuditTools(server);

  const transport = new StdioServerTransport();

  await server.server.connect(transport);

  return server;
}