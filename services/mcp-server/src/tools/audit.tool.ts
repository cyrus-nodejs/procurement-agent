import { api }
from '../client/api.client.js';

export function
registerAuditTools(
  server: any,
) {
  server.tool(
    'log_agent_action',

    {},

    async (
      payload:any,
    ) => {
      const response =
        await api.post(
          '/agent-actions',
          payload,
        );

      return {
        content: [
          {
            type: 'text',
            text:
              JSON.stringify(
                response.data,
              ),
          },
        ],
      };
    },
  );
}