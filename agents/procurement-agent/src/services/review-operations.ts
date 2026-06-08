import { mcpClient } from "../tools/mcp.client.js";

export async function reviewOperations(prompt: string) {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("inventory")) {
    return await mcpClient.callTool("inventory_low_stock", {});
  }

  if (normalized.includes("report")) {
    return await mcpClient.callTool("generate_operations_report", {});
  }

  if (normalized.includes("review")) {
    const inventory = await mcpClient.callTool("inventory_low_stock", {});

    const procurement = await mcpClient.callTool("create_procurement_tasks", {
      products: inventory.products,
    });

    const report = await mcpClient.callTool("generate_operations_report", {});

    return {
      message: "Operations review completed",

      inventory,
      procurement,
      report,
    };
  }
}
