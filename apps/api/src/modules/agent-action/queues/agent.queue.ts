
import {
  InjectQueue,
} from '@nestjs/bullmq';

import {Injectable} from '@nestjs/common'
import {QUEUES} from '../../../common/constants/queues'
import { Queue }
from 'bullmq';


@Injectable()
export class AgentQueue {
  constructor(
    @InjectQueue(
      QUEUES.AGENT,
    )
    private queue: Queue,
  ) {}

  async enqueueReview() {
    return this.queue.add(
      'review-operations',
      {},
    );
  }
}