import mongoose from 'mongoose';
import User from '../models/User.js';
import Team from '../models/Team.js';
import Activity from '../models/Activity.js';
import LeaderboardEntry from '../models/LeaderboardEntry.js';
import Workout from '../models/Workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        console.log('Seed the octofit_db database with test data');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany([
            { name: 'Avery Stone', email: 'avery.stone@octofit.com', role: 'admin' },
            { name: 'Jordan Lee', email: 'jordan.lee@octofit.com', role: 'athlete' },
            { name: 'Mina Patel', email: 'mina.patel@octofit.com', role: 'coach' },
        ]);
        await Team.insertMany([
            { name: 'Aurora Squad', members: 6, sport: 'CrossFit' },
            { name: 'Velocity Crew', members: 4, sport: 'Running' },
            { name: 'Summit Riders', members: 5, sport: 'Cycling' },
        ]);
        await Activity.insertMany([
            { type: 'Workout', durationMinutes: 40, userId: users[0]._id ? 1 : 1 },
            { type: 'Run', durationMinutes: 25, userId: users[1]._id ? 2 : 2 },
            { type: 'Recovery', durationMinutes: 15, userId: users[2]._id ? 3 : 3 },
        ]);
        await LeaderboardEntry.insertMany([
            { rank: 1, user: 'Avery Stone', points: 980 },
            { rank: 2, user: 'Jordan Lee', points: 940 },
            { rank: 3, user: 'Mina Patel', points: 905 },
        ]);
        await Workout.insertMany([
            { title: 'Upper Body Strength', difficulty: 'Intermediate' },
            { title: 'Tempo Run', difficulty: 'Beginner' },
            { title: 'Hill Interval Cycle', difficulty: 'Advanced' },
        ]);
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
