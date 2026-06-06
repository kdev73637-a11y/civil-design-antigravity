// pages/Login.tsx
import React, { useState } from 'react';
import { api } from '../api';
import { ShieldCheck, Loader2 } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      const response = await api.login(email, password);
      // Save credentials
      localStorage.setItem('ujjwal_admin_token', response.token);
      localStorage.setItem('ujjwal_admin_user', JSON.stringify(response.user));
      // Redirect
      window.location.href = '/admin';
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--background)',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Visual background details */}
      <div 
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(201, 166, 107, 0.03)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(201, 166, 107, 0.03)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }}
      />

      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '420px',
          padding: '3rem 2.5rem',
          textAlign: 'center',
          animation: 'scaleIn 0.4s ease forwards'
        }}
      >
        <div style={{ color: 'var(--secondary)', display: 'inline-flex', marginBottom: '1rem' }}>
          <ShieldCheck size={48} />
        </div>
        
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', color: 'var(--text)' }}>Ujjwal CRM Portal</h2>
        <p style={{ fontSize: '0.85rem', marginBottom: '2.5rem', color: 'var(--text-muted)' }}>
          Enter administrator credentials to manage leads and site content.
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-control"
              placeholder="admin@ujjwalinterior.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Password</label>
            <input
              type="password"
              required
              className="form-control"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '1.5rem', textAlign: 'center' }}>
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.9rem' }}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Authenticating...
              </>
            ) : (
              'Access Dashboard'
            )}
          </button>
        </form>

        <div style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <a href="/" style={{ color: 'var(--secondary)', textDecoration: 'underline' }}>Back to Home Page</a>
        </div>
      </div>
      <style>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
export default Login;
