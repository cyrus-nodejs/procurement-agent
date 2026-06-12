import { Module } from '@nestjs/common';
import { SupplierIntelligenceService } from './supplier-intelligence.service';
import { SupplierIntelligenceController} from './supplier-intelligence.controller';
import {SuppliersService} from '../suppliers/suppliers.service'
import { MongooseModule } from '@nestjs/mongoose';
import {SupplierPerformance, SupplierPerformanceSchema} from '../../schemas/supplier-performance.schema'

@Module({
  imports:[
     MongooseModule.forFeature([
      {
        name: SupplierPerformance.name,
        schema: SupplierPerformanceSchema,
      },
    ]),
    SuppliersService

  ],
  controllers: [SupplierIntelligenceController],
  providers: [SupplierIntelligenceService],
})
export class SupplierIntelligenceModule {}
