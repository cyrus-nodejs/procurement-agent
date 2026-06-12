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
@Processor(
  QUEUES.AGENT,
)
export class AgentProcessor
extends WorkerHost {
  async process() {
    console.log(
      'Running Operations Review',
    );

    return true;
  }
}