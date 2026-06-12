import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RateLimitDocument = HydratedDocument<RateLimit>;

@Schema()
export class RateLimit {
  @Prop({ type: String, required: true })
  ip?: string;

  @Prop({ type: Number, default: 1 })
  count?: number;

  @Prop({ type: Date, default: Date.now })
  lastRequestAt?: Date;
}

export const RateLimitSchema =
  SchemaFactory.createForClass(RateLimit);