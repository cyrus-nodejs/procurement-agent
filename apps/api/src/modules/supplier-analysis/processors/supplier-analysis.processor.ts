import {
  Processor,
  WorkerHost,
} from '@nestjs/bullmq';

import { Job } from 'bullmq';

import { Injectable } from '@nestjs/common';

import { SuppliersService } from '../../suppliers/suppliers.service';

@Processor('supplier-analysis')
@Injectable()
export class SupplierAnalysisProcessor
  extends WorkerHost
{
  constructor(
    private readonly supplierService: SuppliersService,
  ) {
    super();
  }

  async process(
    job: Job<any>,
  ) {
    const {
      supplierId,
    } = job.data;

    const supplier =
      await this.supplierService.findById(
        supplierId,
      );

    const reliabilityScore =
      Math.floor(
        Math.random() * 20 + 80,
      );

    const deliveryScore =
      Math.floor(
        Math.random() * 20 + 80,
      );

    const pricingScore =
      Math.floor(
        Math.random() * 20 + 80,
      );

    const overallScore =
      Math.round(
        (
          reliabilityScore +
          deliveryScore +
          pricingScore
        ) / 3,
      );

    return {
      supplierId,

      supplier:
        supplier?.name,

      reliabilityScore,

      deliveryScore,

      pricingScore,

      overallScore,

      analyzedAt:
        new Date(),
    };
  }
}