import 'dotenv/config';
import express from 'express';
import cors from 'cors';
const app = express();
const port = Number(process.env.PORT || 8000);
app.use(cors());
app.use(express.json());
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-tracker-backend' });
});
app.listen(port, () => {
    console.log(`OctoFit Tracker backend listening on port ${port}`);
});
