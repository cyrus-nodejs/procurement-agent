import { api } from "../client/api.client.js";
import { z } from 'zod';
export function registerApprovalTools(
  server: any,
) {
  server.tool(
    "approve_procurement_task",

    {
      taskId: z.string(),
    },

    async ({
      taskId,
    }: {
      taskId: string;
    }) => {
      const response =
        await api.patch(
          `/procurement-tasks/${taskId}/approve`,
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