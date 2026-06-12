import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';

import { Queue } from 'bullmq';

@Injectable()
export class RecommendationQueue {
  constructor(
    @InjectQueue('recommendations')
    private readonly queue: Queue,
  ) {}

  async generateRecommendation(
    productId: string,
  ) {
    return this.queue.add(
      'generate-recommendation',
      {
        productId,
      },
      {
        attempts: 3,
        removeOnComplete: 100,
        removeOnFail: 100,
      },
    );
  }
}