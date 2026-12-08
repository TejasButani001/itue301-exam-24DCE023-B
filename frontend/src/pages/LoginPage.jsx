import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { apiRequest } from '../services/api';

function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      if (mode === 'register') {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: { name, email, password, phone },
        });
        setSuccessMsg('Registration successful. Please log in.');
        setMode('login');
        setPassword('');
      } else {
        const data = await apiRequest('/auth/login', {
          method: 'POST',
          body: { email, password },
        });
        login(data.user, data.token);
        if (data.user?.role === 'doctor') {
          navigate('/doctor');
        } else {
          navigate('/my-appointments');
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-card">
      <h1>{mode === 'login' ? 'Patient / Doctor Login' : 'Patient Registration'}</h1>

      <div className="tab-row">
        <button
          type="button"
          className={mode === 'login' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => {
            setMode('login');
            setError('');
            setSuccessMsg('');
          }}
        >
          Login
        </button>
        <button
          type="button"
          className={mode === 'register' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => {
            setMode('register');
            setError('');
            setSuccessMsg('');
          }}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-stack">
        {mode === 'register' && (
          <>
            <label>
              Full Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your name"
              />
            </label>
            <label>
              Phone (10 digits)
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                pattern="\d{10}"
                placeholder="9876543210"
              />
            </label>
          </>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter password"
          />
        </label>

        {error && <p className="error-box">{error}</p>}
        {successMsg && <p className="success-box">{successMsg}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading
            ? 'Please wait...'
            : mode === 'login'
              ? 'Login'
              : 'Create Patient Account'}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
