import { z } from 'zod';

import { api }
from '../client/api.client.js';



export function
registerReportingTools(
  server: any,
) {
  server.tool(
    'generate_operations_report',

    {
      summary:
        z.string(),

      healthScore:
        z.number(),
    },

    async (
      params:any,
    ) => {
      const response =
        await api.post(
          '/reports',
          params,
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

  server.tool(
    'list_reports',

    {},

    async () => {
      const response =
        await api.get(
          '/reports',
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