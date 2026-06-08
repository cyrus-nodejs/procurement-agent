import { Injectable } from '@nestjs/common';


@Injectable()
export class ForecastingService {
  calculate(
    currentStock: number,
    averageDailySales: number,
  ) {
    const daysUntilStockout =
      Math.floor(
        currentStock /
        averageDailySales,
      );

    return {
      daysUntilStockout,
      recommendedOrderQuantity:
        averageDailySales * 30,
    };
  }
}
