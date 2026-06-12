import { api } from "../client/api.client.js";

export function registerSupplierTools(
  server: any,
) {
  server.tool(
    "rank_suppliers",

    {},

    async () => {
      const response =
        await api.get(
          "/supplier-intelligence/rankings",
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