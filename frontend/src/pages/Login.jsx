import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { errorText } from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const { state } = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    // On success the guest-only route redirects to /profile
    try { await login(email, password); }
    catch (err) { setError(errorText(err)); setBusy(false); }
  };

  return (
    <form onSubmit={submit}>
      <h1>Log in</h1>
      {state?.message && !error && <p className="success">{state.message}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Password<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      <p>New here? <Link to="/register">Create an account</Link></p>
    </form>
  );
}
