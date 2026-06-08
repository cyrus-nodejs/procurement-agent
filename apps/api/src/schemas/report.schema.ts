import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type ReportDocument = HydratedDocument<Report>;

@Schema({ timestamps: true })
export class Report {
  @Prop()
  title!: string;

  @Prop()
  summary!: string;

  @Prop()
  healthScore!: number;

  @Prop({
    type: Object,
  })
  metadata!: Record<string, any>;
}

export const ForecastSchema = SchemaFactory.createForClass(Report);



