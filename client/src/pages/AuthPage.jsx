import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { login, register } from '../services/auth.js';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { authenticate } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await authenticate(isRegister ? register : login, isRegister ? form : { email: form.email, password: form.password });
      navigate('/dashboard');
    } catch (requestError) {
      setError(requestError.message || 'Unable to continue. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="content auth-page">
      <p className="eyebrow">Account</p>
      <h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
      <form className="auth-form" onSubmit={submit}>
        {isRegister && <label>Name<input required minLength="2" maxLength="100" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>}
        <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
        <label>Password<input required type="password" minLength="8" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button disabled={submitting}>{submitting ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
      </form>
      <p>{isRegister ? 'Already have an account?' : 'Need an account?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Register'}</Link></p>
    </main>
  );
}
