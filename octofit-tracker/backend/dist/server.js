import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database.js';
import User from './models/User.js';
import Team from './models/Team.js';
import Activity from './models/Activity.js';
import LeaderboardEntry from './models/LeaderboardEntry.js';
import Workout from './models/Workout.js';
const app = express();
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        service: 'octofit-tracker-backend',
        apiBaseUrl,
    });
});
app.get('/api/users/', async (_req, res) => {
    const users = await User.find().lean();
    res.json({ data: users });
});
app.get('/api/teams/', async (_req, res) => {
    const teams = await Team.find().lean();
    res.json({ data: teams });
});
app.get('/api/activities/', async (_req, res) => {
    const activities = await Activity.find().lean();
    res.json({ data: activities });
});
app.get('/api/leaderboard/', async (_req, res) => {
    const leaderboard = await LeaderboardEntry.find().sort({ rank: 1 }).lean();
    res.json({ data: leaderboard });
});
app.get('/api/workouts/', async (_req, res) => {
    const workouts = await Workout.find().lean();
    res.json({ data: workouts });
});
async function startServer() {
    await connectDatabase();
    app.listen(port, () => {
        console.log(`OctoFit Tracker backend listening on port ${port}`);
        console.log(`API base URL: ${apiBaseUrl}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
