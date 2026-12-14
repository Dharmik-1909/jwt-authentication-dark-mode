import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { errorText } from '../services/api';

const fields = [['name', 'Full name', 'text'], ['email', 'Email', 'email'],
  ['password', 'Password', 'password'], ['confirm', 'Confirm password', 'password']];

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const { confirm, ...body } = form;
    if (!body.name.trim()) return setError('Enter your full name');
    if (body.password.length < 8) return setError('Password must be at least 8 characters');
    if (body.password !== confirm) return setError('Passwords do not match');
    setBusy(true); setError('');
    try {
      await api.post('/register', body);
      navigate('/login', { state: { message: 'Account created. Log in to continue.' } });
    } catch (err) { setError(errorText(err)); setBusy(false); }
  };

  return (
    <form onSubmit={submit}>
      <h1>Create your account</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {fields.map(([key, label, type]) => (
        <label key={key}>{label}
          <input type={type} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        </label>
      ))}
      <button disabled={busy}>{busy ? 'Registering…' : 'Register'}</button>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
