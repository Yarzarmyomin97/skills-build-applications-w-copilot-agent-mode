import { Schema, model } from 'mongoose';
const WorkoutSchema = new Schema({
    title: { type: String, required: true },
    difficulty: { type: String, required: true, enum: ['Beginner', 'Intermediate', 'Advanced'] },
}, { timestamps: true });
const Workout = model('Workout', WorkoutSchema, 'workouts');
export default Workout;
