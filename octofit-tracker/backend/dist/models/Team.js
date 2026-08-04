import { Schema, model } from 'mongoose';
const TeamSchema = new Schema({
    name: { type: String, required: true },
    members: { type: Number, required: true, min: 1 },
    sport: { type: String, required: true },
}, { timestamps: true });
const Team = model('Team', TeamSchema, 'teams');
export default Team;
