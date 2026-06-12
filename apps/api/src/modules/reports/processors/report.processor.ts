import {QUEUES} from '../../../common/constants/queues'

import {
  WorkerHost,
  Processor,
} from '@nestjs/bullmq';

import {ReportsService} from '../reports.service'
import { Job }
from 'bullmq';
@Processor(
  QUEUES.PROCUREMENT,
)



@Processor(
  QUEUES.REPORT,
)
export class ReportsProcessor
extends WorkerHost {
  constructor(
    private readonly service:
      ReportsService,
  ) {
    super();
  }

  async process(
    job: Job,
  ) {
    return this.service.generate(
      job.data.summary,
      job.data.healthScore,
    );
  }
}