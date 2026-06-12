import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type AgentMemoryDocument = HydratedDocument<AgentMemory>;

@Schema({ timestamps: true })
export class AgentMemory {
  @Prop()
  action?: string;

  @Prop()
  prompt?: string;

  @Prop()
  resultSummary?: string;

  @Prop()
  userId?: string;
}

export const ForecastSchema = SchemaFactory.createForClass(AgentMemory);



