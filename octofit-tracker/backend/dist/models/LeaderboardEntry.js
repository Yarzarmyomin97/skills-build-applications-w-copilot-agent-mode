import { Schema, model } from 'mongoose';
const LeaderboardEntrySchema = new Schema({
    rank: { type: Number, required: true, min: 1 },
    user: { type: String, required: true },
    points: { type: Number, required: true, min: 0 },
}, { timestamps: true });
const LeaderboardEntry = model('LeaderboardEntry', LeaderboardEntrySchema, 'leaderboard');
export default LeaderboardEntry;
