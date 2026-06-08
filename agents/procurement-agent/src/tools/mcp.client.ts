export class MCPClient {
  async callTool(
    toolName: string,
    params?: unknown,
  ) {
    return fetch(
      process.env.MCP_SERVER_URL!,
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify({
          toolName,
          params,
        }),
      },
    ).then((r) => r.json());
  }
}

export const mcpClient =
  new MCPClient();