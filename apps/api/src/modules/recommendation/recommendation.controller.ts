import { Controller, Post, Param } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import {RecommendationQueue} from './queues/recommendation.queue'
@Controller('recommendations')
export class RecommendationController {
  constructor(
    private readonly recommendationService: RecommendationService,
   private readonly recommendationQueue:
      RecommendationQueue,
  ) {}


  @Post(':productId')
  async recommend(
    @Param('productId')
    productId: string,
  ) {
    const job =
      await this.recommendationQueue.generateRecommendation(
        productId,
      );

    return {
      message:
        'Recommendation queued',
      jobId:
        job.id,
    };
  }
}
