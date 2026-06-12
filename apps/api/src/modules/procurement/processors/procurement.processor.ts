import {QUEUES} from '../../../common/constants/queues'

import {
  WorkerHost,
  Processor,
} from '@nestjs/bullmq';

import {ProcurementService} from '../procurement.service'
import { Job }
from 'bullmq';
@Processor(
  QUEUES.PROCUREMENT,
)


export class ProcurementProcessor
extends WorkerHost {
  constructor(
    private readonly service:
      ProcurementService,
  ) {
    super();
  }

  async process(
    job: Job,
  ) {
    return this.service.createTask(
      job.data,
    );
  }
}