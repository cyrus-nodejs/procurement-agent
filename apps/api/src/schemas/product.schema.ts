import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';


export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop()
  name?: string;

  @Prop()
  sku?: string;

  @Prop()
  currentStock!: number;

  @Prop()
  minimumStock?: number;

  @Prop()
  supplierId?: string;

  @Prop()
  averageDailySales?: number;

    @Prop({
    default: true,
  })
  active!: boolean;
}

export const ProductSchema = SchemaFactory.createForClass(Product);



