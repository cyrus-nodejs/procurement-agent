import { mcpClient } from '../tools/mcp.client.js';

export async function reviewOperations(
  prompt?: string,
) {
  if (!prompt) {
    return {
      message:
        'No prompt provided',
    };
  }

  const normalized =
    prompt.toLowerCase();

  if (
    normalized.includes(
      'inventory',
    )
  ) {
    const inventory =
      await mcpClient.callTool(
        'inventory_low_stock',
        {},
      );

    return {
      message:
        'Inventory analysis completed',
      inventory,
    };
  }

  if (
    normalized.includes(
      'report',
    )
  ) {
    const report =
      await mcpClient.callTool(
        'generate_operations_report',
        {},
      );

    return {
      message:
        'Report generated',
      report,
    };
  }

  if (
    normalized.includes(
      'review',
    )
  ) {
    const inventory =
      await mcpClient.callTool(
        'inventory_low_stock',
        {},
      );

    const procurement =
      await mcpClient.callTool(
        'create_procurement_tasks',
        {
          products:
            inventory.products,
        },
      );

    const report =
      await mcpClient.callTool(
        'generate_operations_report',
        {},
      );

    return {
      message:
        'Operations review completed',
      inventory,
      procurement,
      report,
    };
  }

  return {
    message:
      'Try: review my operations',
  };
}