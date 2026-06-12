import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { registerInventoryTools } from "./tools/inventory.tool.js";

import { registerProcurementTools } from "./tools/procurement.tool.js";

import { registerReportingTools } from "./tools/reporting.tool.js";

import { registerForecastTools } from "./tools/forecast-stockout.tool.js";

import { registerSupplierTools } from "./tools/rank-suppliers.tool.js";

// import { registerAuditTools } from "./tools/audit.tool.js";

import { registerRiskTools } from "./tools/assess-procurement-risk.tool.js";

import { registerApprovalTools } from "./tools/approve-procurement-task.tool.js";

import { registerAgentTools } from "./tools/log-agent-action.tool.js";

export async function createServer() {
  const server = new McpServer({
    name: process.env.MCP_SERVER_NAME ?? "procurement-mcp",

    version: process.env.MCP_SERVER_VERSION ?? "1.0.0",
  });

  registerForecastTools(server);
  registerProcurementTools(server);
  registerReportingTools(server);
  registerInventoryTools(server);
  registerSupplierTools(server);
  registerRiskTools(server);
  registerApprovalTools(server);
  registerAgentTools(server);
  // registerAuditTools(server);

  const transport = new StdioServerTransport();

  await server.server.connect(transport);

  return server;
}
