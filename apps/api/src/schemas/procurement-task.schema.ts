import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';

import {ProcurementStatus} from '../common/utils/enums.utils'
export type ProcurementTaskDocument = HydratedDocument<ProcurementTask>;

@Schema({ timestamps: true })
export class ProcurementTask {
  @Prop()
  productId?: string;

  @Prop()
  supplierId?: string;

  @Prop()
  quantity?: number;

  @Prop({
     type: String,
    enum: Object.values(ProcurementStatus),
    default: ProcurementStatus.PENDING,
  })
  status?:ProcurementStatus
 
@Prop()
approvedAt?: Date;

@Prop()
approvedBy?: string;
  @Prop()
  reason?: string;

  @Prop()
  createdBy?: string;
}

export const ProcurementTaskSchema = SchemaFactory.createForClass(ProcurementTask);



