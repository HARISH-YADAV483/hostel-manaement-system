import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function Pro() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/pro-auth', { specialPassword: password });
      // Store pro token for cross-origin session fallback
      if (data.proToken) {
        localStorage.setItem('proToken', data.proToken);
      }
      navigate('/contribute');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid password');
    }
  };

  return (
    <div style={{ margin: 0, minHeight: '100vh', background: 'radial-gradient(circle at top, #1b1f2a, #0b0e14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e5e7eb' }}>
      <div style={{ width: '100%', maxWidth: '420px', padding: '2.5rem 2rem', background: 'rgba(15,18,30,0.9)', borderRadius: '16px', boxShadow: '0 0 40px rgba(0,255,200,0.15)', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.8rem', color: '#22d3ee' }}>🔒</div>
        <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem', color: '#e5e7eb' }}>Secure Pro Access</h2>
        <div style={{ fontSize: '0.9rem', color: '#9ca3af', marginBottom: '2rem' }}>Authorized personnel only</div>
        {error && <p style={{ color: '#f87171' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type="password" placeholder="Enter secure passcode" required value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: '0.9rem 1rem', fontSize: '1rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.15)', background: '#0b0e14', color: '#fff', outline: 'none', boxSizing: 'border-box' }} />
          <button type="submit" style={{ marginTop: '1.5rem', width: '100%', padding: '0.9rem', fontSize: '1rem', fontWeight: 600, borderRadius: '10px', border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #22d3ee, #06b6d4)', color: '#020617' }}>
            Unlock Access
          </button>
        </form>
        <div style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: '#6b7280' }}>This system is monitored and protected</div>
      </div>
    </div>
  );
}

export default Pro;
