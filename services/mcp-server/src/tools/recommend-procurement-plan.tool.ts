import { z } from 'zod';

import { api }
from '../client/api.client.js';

type RecommendProcurementPlanParams = {
  productId: string;
};

export function registerRecommendationTools(
  server: any,
) {
  server.tool(
    'recommend_procurement_plan',

    {
      productId: z.string(),
    },

    async ({
      productId
    }: RecommendProcurementPlanParams) => {
      const response =
        await api.post(
          `/recommendations/${productId}`,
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