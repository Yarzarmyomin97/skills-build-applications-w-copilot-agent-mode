import { Schema, model, type InferSchemaType } from 'mongoose';

const WorkoutSchema = new Schema(
  {
    title: { type: String, required: true },
    difficulty: { type: String, required: true, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  },
  { timestamps: true },
);

export type WorkoutDocument = InferSchemaType<typeof WorkoutSchema>;

const Workout = model<WorkoutDocument>('Workout', WorkoutSchema, 'workouts');

export default Workout;
