import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument} from 'mongoose';


export type AgentActionDocument = HydratedDocument<AgentAction>;

@Schema({
  timestamps: true,
})
export class AgentAction {
  @Prop()
  action?: string;

  @Prop()
  toolName?: string;

  @Prop()
  reasoning?: string;

  @Prop({
    type: Object,
  })
  payload?: Record<string, any>;

  @Prop()
  executionTimeMs?: number;

  @Prop({
    default: true,
  })
  successful?: boolean;
}

export const AgentActionSchema = SchemaFactory.createForClass(AgentAction);



