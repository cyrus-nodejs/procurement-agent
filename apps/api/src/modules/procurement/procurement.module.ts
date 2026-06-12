import { Module } from '@nestjs/common';
import { ProcurementService } from './procurement.service';
import { ProcurementController } from './procurement.controller';
import {ProcurementProcessor} from './processors/procurement.processor'
import {ProcurementQueue} from './queues/procurement.queue'
@Module({
  controllers: [ProcurementController],
  providers: [ProcurementService, ProcurementProcessor, ProcurementQueue],
})
export class ProcurementModule {}
