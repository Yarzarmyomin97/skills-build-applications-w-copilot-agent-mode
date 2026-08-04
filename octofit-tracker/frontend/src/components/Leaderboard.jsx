import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeRecords } from '../api.js';

function Leaderboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const response = await fetch(buildApiUrl('leaderboard'));
        const payload = await response.json();
        setRows(normalizeRecords(payload));
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    }

    loadLeaderboard();
  }, []);

  if (loading) return <p className="text-light">Loading leaderboard...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card bg-dark text-light p-3">
      <h2>Leaderboard</h2>
      <ol className="mb-0">
        {rows.map((entry) => (
          <li key={entry._id || `${entry.rank}-${entry.user}`}>
            {entry.user} — {entry.points} pts
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Leaderboard;
