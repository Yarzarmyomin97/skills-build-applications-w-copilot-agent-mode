import { Schema, model, type InferSchemaType } from 'mongoose';

const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    members: { type: Number, required: true, min: 1 },
    sport: { type: String, required: true },
  },
  { timestamps: true },
);

export type TeamDocument = InferSchemaType<typeof TeamSchema>;

const Team = model<TeamDocument>('Team', TeamSchema, 'teams');

export default Team;
