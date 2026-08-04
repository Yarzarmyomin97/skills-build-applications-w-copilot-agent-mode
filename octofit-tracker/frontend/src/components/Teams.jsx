import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeRecords } from '../api.js';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTeams() {
      try {
        const response = await fetch(buildApiUrl('teams'));
        const payload = await response.json();
        setTeams(normalizeRecords(payload));
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load teams');
      } finally {
        setLoading(false);
      }
    }

    loadTeams();
  }, []);

  if (loading) return <p className="text-light">Loading teams...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card bg-dark text-light p-3">
      <h2>Teams</h2>
      <ul className="mb-0">
        {teams.map((team) => (
          <li key={team._id || team.name}>
            {team.name} — {team.members} members — {team.sport}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Teams;
