import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

import { Injectable } from '@nestjs/common';

import { InventoryService } from '../../inventory/inventory.service';
import { ForecastingService } from '../../forecasting/forecasting.service';
import { RiskService } from '../../risk/risk.service';
import { SupplierIntelligenceService } from '../../supplier-intelligence/supplier-intelligence.service';

@Processor('recommendations')
@Injectable()
export class RecommendationProcessor extends WorkerHost {
  constructor(
    private readonly inventoryService: InventoryService,

    private readonly forecastingService: ForecastingService,

    private readonly riskService: RiskService,

    private readonly supplierService: SupplierIntelligenceService,
  ) {
    super();
  }

  async process(job: Job<any>) {
    const { productId } = job.data;

    const product =
      await this.inventoryService.findById(
        productId,
      );

    const forecast =
      await this.forecastingService.getForecast(
        productId,
      );

    const risk =
      await this.riskService.assessRisk(
        productId,
      );

    const suppliers =
      await this.supplierService.rankSuppliers();

    const bestSupplier =
      suppliers[0];

    return {
      productId,

      supplier:
        bestSupplier,

      stockoutDays:
        forecast.daysUntilStockout,

      riskLevel:
        risk.risk,

      recommendedOrderQuantity:
        forecast.recommendedOrderQuantity,

      generatedAt:
        new Date(),
    };
  }
}