import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';
import { AuthContext } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUserData } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(email, password);
      // Update context with user data
      setUserData(response);
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-left">
          <h1>facebook</h1>
          <p>Facebook helps you connect and share with the people in your life.</p>
        </div>
        <div className="login-right">
          <form onSubmit={handleLogin} className="auth-form">
            {error && <div className="error-message">{error}</div>}
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              disabled={loading}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              disabled={loading}
              required
            />
            <button 
              type="submit" 
              className="login-btn" 
              disabled={loading}
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
            <div className="divider"></div>
            <Link to="/register" className="register-btn-link">
              <button type="button" className="register-btn" disabled={loading}>Create New Account</button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
