import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeRecords } from '../api.js';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(buildApiUrl('users'));
        const payload = await response.json();
        setUsers(normalizeRecords(payload));
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load users');
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  if (loading) return <p className="text-light">Loading users...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card bg-dark text-light p-3">
      <h2>Users</h2>
      <ul className="mb-0">
        {users.map((user) => (
          <li key={user._id || user.email || user.name}>
            {user.name} — {user.email} ({user.role})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
