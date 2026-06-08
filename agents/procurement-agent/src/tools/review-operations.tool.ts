import { reviewOperations } from "../workflows/review-operations.workflow.js";

export const reviewOperationsTool = {
  name: "review_operations",
  description: "Runs procurement operations review workflow",
  execute: async () => {
    return await reviewOperations();
  },
};