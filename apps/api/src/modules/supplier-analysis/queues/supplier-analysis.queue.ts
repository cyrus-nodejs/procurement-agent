import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';

import { Queue } from 'bullmq';

@Injectable()
export class SupplierAnalysisQueue {
  constructor(
    @InjectQueue('supplier-analysis')
    private readonly queue: Queue,
  ) {}

  async analyzeSupplier(
    supplierId: string,
  ) {
    return this.queue.add(
      'analyze-supplier',
      {
        supplierId,
      },
      {
        attempts: 3,
        removeOnComplete: 100,
        removeOnFail: 100,
      },
    );
  }
}