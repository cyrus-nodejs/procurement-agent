import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import {QUEUES} from '../../common/constants/queues'
import  { ForecastingProcessor} from './processors/forecasting.processor'
import {ForecastingQueue} from './queues/forecasting.queue'
import { ForecastingService } from './forecasting.service';
import { ForecastingController } from './forecasting.controller';

@Module({
    imports: [
   BullModule.registerQueue({
  name:
    QUEUES.FORECAST,
})
  ],
  controllers: [ForecastingController],
  providers: [ForecastingService, ForecastingProcessor],
})
export class ForecastingModule {}
