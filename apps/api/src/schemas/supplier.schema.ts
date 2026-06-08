import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';


export type SupplierDocument = HydratedDocument<Supplier>;

@Schema({ timestamps: true })
export class Supplier {
  @Prop()
  name!: string;

  @Prop()
  email!: string;

  @Prop()
  phone!: string;
 @Prop()
  address!: string;

  @Prop({
    default: 5,
  })
  rating!: number;
}


export const SupplierSchema = SchemaFactory.createForClass(Supplier);



