import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type SupplierPerformanceDocument = HydratedDocument<SupplierPerformance>;

@Schema({ timestamps: true })
export class SupplierPerformance {
  @Prop({ required: true })
  supplierId?: string;

  @Prop({ default: 0 })
  averageDeliveryDays?: number;

  @Prop({ default: 0 })
  lateDeliveries?: number;

  @Prop({ default: 0 })
  qualityScore?: number;

  @Prop({ default: 0 })
  priceScore?: number;

  @Prop({ default: 0 })
  reliabilityScore?: number;
}

export const SupplierPerformanceSchema = SchemaFactory.createForClass(SupplierPerformance);


