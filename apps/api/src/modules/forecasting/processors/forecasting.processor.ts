import {QUEUES} from '../../../common/constants/queues'

import {
  WorkerHost,
  Processor,
} from '@nestjs/bullmq';

import { Job }
from 'bullmq';

@Processor(
  QUEUES.FORECAST,
)
export class ForecastingProcessor
extends WorkerHost {
  async process(
    job: Job,
  ) {
    const {
      productId,
    } = job.data;

    console.log(
      'Forecasting:',
      productId,
    );

    return true;
  }
}