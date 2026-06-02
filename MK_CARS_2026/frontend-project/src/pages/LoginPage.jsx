import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
      <div style={{ width: '100%', maxWidth: 360, padding: '0 24px' }}>
        <div style={{ borderBottom: '2px solid #000', paddingBottom: 16, marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>MK Cars</div>
          <div style={{ fontSize: 22, fontWeight: 600 }}>HR Management</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Username</label>
            <input
              name="username" value={form.username} onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #000', background: '#fff', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
              placeholder="admin"
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>Password</label>
            <input
              type="password" name="password" value={form.password} onChange={handleChange}
              required
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #000', background: '#fff', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div style={{ border: '1px solid #000', padding: '8px 12px', fontSize: 12, marginBottom: 16 }}>
              {error}
            </div>
          )}

          <button
            type="submit" disabled={loading}
            style={{ width: '100%', padding: '11px', background: '#000', color: '#fff', border: 'none', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', opacity: loading ? 0.6 : 1 }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: 24, fontSize: 11, color: '#888' }}>
          Default: admin / Admin@123
        </div>
      </div>
    </div>
  );
}
