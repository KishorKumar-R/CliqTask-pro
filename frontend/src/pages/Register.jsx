import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-12">
      {/* Brand Splash */}
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="w-16 h-16 mb-4 rounded-2xl bg-gradient-to-tr from-[var(--flux-brand-primary)] to-[var(--flux-brand-secondary)] p-0.5 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
          <div className="w-full h-full bg-[var(--flux-bg-page)] rounded-[calc(1rem-2px)] flex items-center justify-center overflow-hidden">
             <img src={logo} alt="Flux Logo" className="w-10 h-10 object-contain" />
          </div>
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[var(--flux-brand-primary)] to-[var(--flux-brand-secondary)] bg-clip-text text-transparent mb-1">
          Join Flux
        </h1>
        <p className="text-[var(--flux-text-secondary)] text-xs tracking-widest uppercase font-semibold opacity-70">
          The new standard for social feedback
        </p>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-[420px] bg-[var(--flux-bg-surface)] border border-[var(--flux-border-primary)] rounded-[var(--flux-radius-xl)] p-8 shadow-[var(--flux-shadow-lg)]">
        {error && (
          <div className="mb-6 p-3 bg-[var(--flux-dislike-bg)] border border-[var(--flux-dislike-border)] rounded-lg text-[var(--flux-dislike)] text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[var(--flux-text-muted)] mb-2 ml-1">Username</label>
            <input 
              type="text" 
              required
              className="flux-input w-full" 
              placeholder="Pick a unique username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[var(--flux-text-muted)] mb-2 ml-1">Email Address</label>
            <input 
              type="email" 
              required
              className="flux-input w-full" 
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[var(--flux-text-muted)] mb-2 ml-1">Password</label>
            <input 
              type="password" 
              required
              className="flux-input w-full" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className={`flux-button-primary w-full py-3 mt-4 text-sm uppercase tracking-widest ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating account...' : 'Join the Movement'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[var(--flux-border-primary)] text-center">
          <p className="text-[var(--flux-text-secondary)] text-sm">
            Already have an account? {' '}
            <Link to="/login" className="text-[var(--flux-brand-primary)] font-semibold hover:underline decoration-2 underline-offset-4">
              Enter Flux
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
