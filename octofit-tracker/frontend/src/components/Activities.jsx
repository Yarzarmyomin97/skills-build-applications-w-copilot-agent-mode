import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeRecords } from '../api.js';

function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadActivities() {
      try {
        const response = await fetch(buildApiUrl('activities'));
        const payload = await response.json();
        setActivities(normalizeRecords(payload));
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load activities');
      } finally {
        setLoading(false);
      }
    }

    loadActivities();
  }, []);

  if (loading) return <p className="text-light">Loading activities...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card bg-dark text-light p-3">
      <h2>Activities</h2>
      <ul className="mb-0">
        {activities.map((activity) => (
          <li key={activity._id || `${activity.type}-${activity.userId}`}>
            {activity.type} — {activity.durationMinutes} min (user {activity.userId})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Activities;
