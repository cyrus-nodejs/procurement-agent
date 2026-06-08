import { z } from 'zod';
import { api }
from '../client/api.client.js';

export function
registerProcurementTools(
  server: any,
) {
  server.tool(
    'create_procurement_task',

    {
      productId:
        z.string(),

      supplierId:
        z.string(),

      quantity:
        z.number(),

      reason:
        z.string(),
    },

    async (
      params:unknown,
    ) => {
      const response =
        await api.post(
          '/procurement',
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
    'list_procurement_tasks',

    {},

    async () => {
      const response =
        await api.get(
          '/procurement',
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