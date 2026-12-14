import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api, { errorText } from '../services/api';

export default function Profile() {
  const { token, logout } = useAuth();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    api.get('/profile', { headers: { Authorization: `Bearer ${token}` }, signal: ctrl.signal })
      .then(({ data }) => setUser(data.user))
      .catch((e) => {
        if (ctrl.signal.aborted) return;
        e.response?.status === 401 ? logout() : setError(errorText(e));
      });
    return () => ctrl.abort();
  }, [token]);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!user) return <p>Loading profile…</p>;
  return (
    <section>
      <h1>Welcome, {user.name}</h1>
      <dl>
        <dt>Name</dt><dd>{user.name}</dd>
        <dt>Email</dt><dd>{user.email}</dd>
        <dt>Member since</dt><dd>{new Date(user.createdAt).toLocaleDateString()}</dd>
      </dl>
      <button onClick={logout}>Log out</button>
    </section>
  );
}
