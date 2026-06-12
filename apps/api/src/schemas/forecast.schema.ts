import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type ForecastDocument = HydratedDocument<Forecast>;

@Schema({ timestamps: true })
export class Forecast {
  @Prop()
  productId!: string;

  @Prop()
  currentStock?: number;

  @Prop()
  averageDailySales?: number;

  @Prop()
  daysUntilStockout?: number;

  @Prop()
  recommendedOrderQuantity?: number;
}

export const ForecastSchema = SchemaFactory.createForClass(Forecast);



