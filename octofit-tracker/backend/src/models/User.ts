import { Schema, model, type InferSchemaType } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, required: true, enum: ['admin', 'athlete', 'coach'] },
  },
  { timestamps: true },
);

export type UserDocument = InferSchemaType<typeof UserSchema>;

const User = model<UserDocument>('User', UserSchema, 'users');

export default User;
