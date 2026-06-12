import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type SupplierAnalysisDocument = HydratedDocument<SupplierAnalysis>;
@Schema({ timestamps: true })
export class SupplierAnalysis {
   @Prop()
  supplierId?: string;

  @Prop()
  supplierName?: string;

  @Prop()
  overallScore?: number;

  @Prop({
    type: Object,
  })
  breakdown?: Record<
    string,
    number
  >;
}

export const SupplierAnalysisSchema = SchemaFactory.createForClass(SupplierAnalysis);


