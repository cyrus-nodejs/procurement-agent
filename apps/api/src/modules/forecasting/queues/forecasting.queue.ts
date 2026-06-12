import {
  InjectQueue,
} from '@nestjs/bullmq';

import {Injectable} from '@nestjs/common'
import {QUEUES} from '../../../common/constants/queues'
import { Queue }
from 'bullmq';

@Injectable()
export class ForecastingQueue {
  constructor(
    @InjectQueue(
      QUEUES.FORECAST,
    )
    private queue: Queue,
  ) {}

  async enqueue(
    productId: string,
  ) {
    await this.queue.add(
      'forecast-product',
      {
        productId,
      },

      {
        attempts: 3,

        backoff: {
          type: 'exponential',
          delay: 2000,
        },
      },
    );
  }
}