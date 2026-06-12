import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq'
import { RecommendationService } from './recommendation.service';
import { RecommendationController } from './recommendation.controller';
import {RecommendationQueue} from './queues/recommendation.queue'
import {RecommendationProcessor} from './processors/recommendation.processor'
@Module({
  imports: [
    BullModule.registerQueue({
      name: 'recommendations',
    }),
  ],
  controllers: [RecommendationController],
  providers: [RecommendationService, RecommendationQueue, RecommendationProcessor],
 exports: [
    RecommendationQueue,
  ],
})
export class RecommendationModule {}
