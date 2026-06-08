import {
  inventoryLowStock,
}
from '../tools/inventory.tool.js';

import {
  forecastStockout,
}
from '../tools/forecasting.tools.js';

import {
  createProcurementTask,
}
from '../tools/procurement.tool.js';

export async function
runProcurementWorkflow() {
  const lowStock =
    await inventoryLowStock();

  const tasks = [];

  for (
    const product of
    lowStock.data
  ) {
    const forecast =
      await forecastStockout(
        product.currentStock,
        product.averageDailySales,
      );

    if (
      forecast.data
        .daysUntilStockout <= 7
    ) {
      const task =
        await createProcurementTask(
          {
            productId:
              product._id,

            supplierId:
              product.supplierId,

            quantity:
              forecast.data
                .recommendedOrderQuantity,

            reason:
              'Predicted stockout',
          },
        );

      tasks.push(task);
    }
  }

  return tasks;
}