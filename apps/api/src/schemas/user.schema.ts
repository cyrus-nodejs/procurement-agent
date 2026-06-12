import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { UserRole } from "../common/utils/enums.utils";

export type UserDocument = HydratedDocument<User>;


@Schema({
  timestamps: true,
})
export class User {
  @Prop({
    unique: true,
    required: true,
  })
  email!: string;

  @Prop({
    required: true,
  })
  password!: string;

  @Prop({
    enum: [UserRole],
    default: UserRole.VIEWER,
  })
  role?: string;

   @Prop({
    default: true,
  })
  active?: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
