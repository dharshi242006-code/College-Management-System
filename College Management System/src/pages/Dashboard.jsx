import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const cards = [
  { key: 'departments', label: 'Departments', to: '/departments', icon: '🏛️' },
  { key: 'students', label: 'Students', to: '/students', icon: '🎓' },
  { key: 'staff', label: 'Staff', to: '/staff', icon: '👩‍🏫' },
  { key: 'parents', label: 'Parents', to: '/parents', icon: '👪' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [counts, setCounts] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all(cards.map(async (c) => [c.key, (await api(`/${c.key}`)).length]))
      .then((entries) => setCounts(Object.fromEntries(entries)))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Welcome, {user?.name} 👋</h1>
      <p className="muted">College Management System overview</p>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="stat-grid">
        {cards.map((c) => (
          <Link key={c.key} to={c.to} className="stat">
            <span className="stat-icon">{c.icon}</span>
            <strong>{counts[c.key] ?? '–'}</strong>
            <span>{c.label}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
