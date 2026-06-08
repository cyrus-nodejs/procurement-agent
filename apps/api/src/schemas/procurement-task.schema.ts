import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type ProcurementTaskDocument = HydratedDocument<ProcurementTask>;

@Schema({ timestamps: true })
export class ProcurementTask {
  @Prop()
  productId!: string;

  @Prop()
  supplierId!: string;

  @Prop()
  quantity!: number;

  @Prop({
    default: 'pending',
  })
  status!:
    | 'pending'
    | 'approved'
    | 'ordered'
    | 'completed';

  @Prop()
  reason!: string;

  @Prop()
  createdBy!: string;
}

export const ProcurementTaskSchema = SchemaFactory.createForClass(ProcurementTask);



