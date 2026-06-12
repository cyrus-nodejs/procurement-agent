import { Controller, Get, Post, Param } from '@nestjs/common';
import { SupplierIntelligenceService } from './supplier-intelligence.service';
import {SupplierAnalysisQueue} from '../supplier-analysis/queues/supplier-analysis.queue'

@Controller('supplier-intelligence')
export class SupplierIntelligenceController {
  constructor(private readonly supplierIntelligenceService: SupplierIntelligenceService,
    private readonly supplierAnalysisQueue: SupplierAnalysisQueue
  ) {}

   @Post(':supplierId/analyze')
  async analyze(
    @Param('supplierId')
    supplierId: string,
  ) {
    const job =
      await this.supplierAnalysisQueue.analyzeSupplier(
        supplierId,
      );

    return {
      message:
        'Supplier analysis queued',
      jobId: job.id,
    };
  }

   @Get('rankings')
  ranking() {
    return this.supplierIntelligenceService.rankSuppliers();
  }
}
