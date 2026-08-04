import { Schema, model, type InferSchemaType } from 'mongoose';

const LeaderboardEntrySchema = new Schema(
  {
    rank: { type: Number, required: true, min: 1 },
    user: { type: String, required: true },
    points: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

export type LeaderboardEntryDocument = InferSchemaType<typeof LeaderboardEntrySchema>;

const LeaderboardEntry = model<LeaderboardEntryDocument>(
  'LeaderboardEntry',
  LeaderboardEntrySchema,
  'leaderboard',
);

export default LeaderboardEntry;
