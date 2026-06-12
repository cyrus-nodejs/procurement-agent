import { api } from "../client/api.client.js";
import { z } from 'zod';
export function registerRiskTools(
  server: any,
) {
  server.tool(
    "assess_procurement_risk",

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
          `/risk/${productId}`,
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