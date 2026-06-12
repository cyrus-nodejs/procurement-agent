import { api } from "../client/api.client.js";
import { z } from 'zod';
export function registerForecastTools(
  server: any,
) {
  server.tool(
    "forecast_stockout",

    {
      productId: z.string(),
    },

    async ({
      productId,
    }: {
      productId: string;
    }) => {
      const response =
        await api.get(
          `/forecasts/${productId}`,
        );

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              response.data,
            ),
          },
        ],
      };
    },
  );
}