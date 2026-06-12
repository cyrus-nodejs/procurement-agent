import { z } from 'zod';
import { api } from '../client/api.client.js';

export function registerAgentTools(
  server: any,
) {
  server.tool(
    'log_agent_action',

    {
      action: z.string(),
      toolName: z.string(),
      reasoning: z.string(),
      payload: z.any(),
      executionTimeMs: z.number(),
      successful: z.boolean(),
    },

    async (payload: any) => {
      const response =
        await api.post(
          '/agent-actions',
          payload,
        );

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              response.data,
            ),
          },
        ],
      };
    },
  );
}