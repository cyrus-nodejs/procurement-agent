import { Agent } from "@google/adk";
import { SYSTEM_PROMPT } from "./prompts/system.prompt.js";
import { reviewOperationsTool } from "./tools/review-operations.tool.js";

export const procurementAgent = new Agent({
  name: "procurement-agent",
  description: "SME Procurement Intelligence Agent",
  instruction: SYSTEM_PROMPT,
  tools: [reviewOperationsTool],
});