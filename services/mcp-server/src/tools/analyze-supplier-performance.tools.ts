import { z } from 'zod';
import { api } from '../client/api.client.js';
type AnalyzeSupplierParams = {
  supplierId: string;
};
export function registerSupplierAnalysisTools(
  server: any,
) {
  server.tool(
    'analyze_supplier_performance',

    {
      supplierId: z.string(),
    },

    async ({
      supplierId,
    }: AnalyzeSupplierParams) => {
      const response =
        await api.post(
          `/supplier-intelligence/${supplierId}/analyze`,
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