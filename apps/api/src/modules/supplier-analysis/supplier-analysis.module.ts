import { Module } from '@nestjs/common';
import { SupplierAnalysisService } from './supplier-analysis.service';
import { SupplierAnalysisController } from './supplier-analysis.controller';
import { BullModule } from '@nestjs/bullmq';
import { SupplierAnalysisQueue } from './queues/supplier-analysis.queue';
import { SupplierAnalysisProcessor} from './processors/supplier-analysis.processor';
@Module({
  imports: [
    BullModule.registerQueue({
      name: 'supplier-analysis',
    }),
  ],
  controllers: [SupplierAnalysisController],
  providers: [SupplierAnalysisService, SupplierAnalysisProcessor, SupplierAnalysisQueue],
  exports:[SupplierAnalysisQueue]
})
export class SupplierAnalysisModule {}
