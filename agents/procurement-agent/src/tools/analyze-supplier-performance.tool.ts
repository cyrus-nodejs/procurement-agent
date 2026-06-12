import { FunctionTool } from "@google/adk";
import { z } from "zod";
import { mcpClient } from "./mcp.client.js";

const AnalyzeSupplierPerformanceSchema = z.object({
  supplierId: z
    .string()
    .describe("The unique database identifier for the supplier"),
});

export const analyzeSupplierPerformanceTool = new FunctionTool<
  typeof AnalyzeSupplierPerformanceSchema
>({
  name: "analyze_supplier_performance",

  description:
    "Analyze supplier delivery reliability, pricing, quality and performance trends.",

  inputSchema: AnalyzeSupplierPerformanceSchema,

  execute: async (args) => {
    const { supplierId } = args;

    return await mcpClient.callTool("analyze_supplier_performance", {
      supplierId,
    });
  },
});
