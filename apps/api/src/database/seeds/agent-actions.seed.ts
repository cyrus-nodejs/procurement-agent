export const agentActionsSeed = [
  {
    action: 'Inventory Analysis',
    toolName: 'inventory_low_stock',
    reasoning:
      'Detected products below threshold',
    successful: true,
    executionTimeMs: 1200,
  },

  {
    action: 'Forecast Generation',
    toolName: 'generate_forecast',
    reasoning:
      'Predicted stock depletion',
    successful: true,
    executionTimeMs: 1800,
  },

  {
    action: 'Supplier Ranking',
    toolName: 'rank_suppliers',
    reasoning:
      'Evaluated supplier performance',
    successful: true,
    executionTimeMs: 950,
  },

  {
    action: 'Procurement Recommendation',
    toolName: 'recommend_procurement_plan',
    reasoning:
      'Generated procurement plan',
    successful: true,
    executionTimeMs: 2200,
  },
];