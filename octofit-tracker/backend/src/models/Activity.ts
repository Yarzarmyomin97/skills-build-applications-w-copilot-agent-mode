import { Schema, model, type InferSchemaType } from 'mongoose';

const ActivitySchema = new Schema(
  {
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    userId: { type: Number, required: true },
  },
  { timestamps: true },
);

export type ActivityDocument = InferSchemaType<typeof ActivitySchema>;

const Activity = model<ActivityDocument>('Activity', ActivitySchema, 'activities');

export default Activity;
