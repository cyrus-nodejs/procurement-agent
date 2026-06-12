import { Module } from '@nestjs/common';
import { RiskService } from './risk.service';
import { RiskController } from './risk.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {InventoryModule} from '../inventory/inventory.module'
import {RiskAssessment, RiskAssessmentSchema} from '../../schemas/risk-assessment.schema'

@Module({
  imports:[MongooseModule.forFeature([
      {
        name: RiskAssessment.name,
        schema: RiskAssessmentSchema,
      },
      
    ]),
    InventoryModule
  ],
  controllers: [RiskController],
  providers: [RiskService],
})
export class RiskModule {}
