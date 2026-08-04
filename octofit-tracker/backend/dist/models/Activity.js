import { Schema, model } from 'mongoose';
const ActivitySchema = new Schema({
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    userId: { type: Number, required: true },
}, { timestamps: true });
const Activity = model('Activity', ActivitySchema, 'activities');
export default Activity;
