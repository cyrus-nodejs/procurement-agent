import {
  InjectQueue,
} from '@nestjs/bullmq';

import {Injectable} from '@nestjs/common'
import {QUEUES} from '../../../common/constants/queues'
import { Queue }
from 'bullmq';




@Injectable()
export class ReportsQueue {
  constructor(
    @InjectQueue(
      QUEUES.REPORT,
    )
    private queue: Queue,
  ) {}

  async generate(
    payload: any,
  ) {
    return this.queue.add(
      'generate-report',
      payload,
    );
  }
}