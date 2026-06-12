import { z } from 'zod';

import { api }
from '../client/api.client.js';

export function
registerForecastTools(
  server: any,
) {
  server.tool(
    'generate_forecast',

    {
      currentStock:
        z.number(),

      averageDailySales:
        z.number(),
    },

    async (
      params:unknown,
    ) => {
      const response =
        await api.post(
          '/forecasts',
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
}