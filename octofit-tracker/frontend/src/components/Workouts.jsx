import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeRecords } from '../api.js';

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch(buildApiUrl('workouts'));
        const payload = await response.json();
        setWorkouts(normalizeRecords(payload));
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load workouts');
      } finally {
        setLoading(false);
      }
    }

    loadWorkouts();
  }, []);

  if (loading) return <p className="text-light">Loading workouts...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card bg-dark text-light p-3">
      <h2>Workouts</h2>
      <ul className="mb-0">
        {workouts.map((workout) => (
          <li key={workout._id || workout.title}>
            {workout.title} — {workout.difficulty}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Workouts;
