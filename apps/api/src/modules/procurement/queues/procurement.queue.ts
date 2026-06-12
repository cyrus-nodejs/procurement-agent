import {
  InjectQueue,
} from '@nestjs/bullmq';

import {Injectable} from '@nestjs/common'
import {QUEUES} from '../../../common/constants/queues'
import { Queue }
from 'bullmq';



@Injectable()
export class ProcurementQueue {
  constructor(
    @InjectQueue(
      QUEUES.PROCUREMENT,
    )
    private queue: Queue,
  ) {}

  async createTask(
    payload: any,
  ) {
    return this.queue.add(
      'create-task',
      payload,
    );
  }
}