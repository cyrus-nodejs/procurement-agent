import {
  inventoryLowStock,
}
from '../tools/inventory.tool.js';

import {
  generateReport,
}
from '../tools/reporting.tool.js';

import {
  runProcurementWorkflow,
}
from './procurement.workflow.js';

export async function
reviewOperations() {
  const lowStock =
    await inventoryLowStock();

  const tasks =
    await runProcurementWorkflow();

  const report =
    await generateReport(
      `Detected ${lowStock.data.length}
       low stock products`,
      75,
    );

  return {
    lowStock,
    tasks,
    report,
  };
}