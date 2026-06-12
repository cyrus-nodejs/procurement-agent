import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type RiskAssessmentDocument = HydratedDocument<RiskAssessment>;
@Schema({ timestamps: true })
export class RiskAssessment {
  @Prop()
  productId?: string;

  @Prop()
  riskLevel?: string;

  @Prop()
  reason?: string;

  @Prop()
  stockoutDate!: Date;
}

export const RiskAssessmentSchema = SchemaFactory.createForClass(RiskAssessment);


