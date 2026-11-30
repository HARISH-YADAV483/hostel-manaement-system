import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await API.post('/register', { email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', margin: 0, background: 'linear-gradient(135deg, #4f46e5, #9333ea)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ background: '#fff', width: '100%', maxWidth: '400px', padding: '25px', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Register</h2>
        {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '12px' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter email (@nitkkr.ac.in)"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', boxSizing: 'border-box' }}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '12px', marginBottom: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px', boxSizing: 'border-box' }}
          />
          <button
            type="submit"
            style={{ width: '100%', padding: '12px', border: 'none', borderRadius: '6px', background: '#4f46e5', color: '#fff', fontSize: '15px', cursor: 'pointer', marginBottom: '10px' }}
          >
            Register
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <Link to="/login" style={{ textDecoration: 'none', color: '#4f46e5', fontWeight: 'bold' }}>Already have an account?</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
