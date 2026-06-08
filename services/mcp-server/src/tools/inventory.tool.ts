import { api }
from '../client/api.client.js';

export function
registerInventoryTools(
  server: any,
) {
  server.tool(
    'inventory_check',

    {},

    async () => {
      const response =
        await api.get(
          '/inventory',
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
    'inventory_low_stock',

    {},

    async () => {
      const response =
        await api.get(
          '/inventory/low-stock',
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