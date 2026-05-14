import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import authService from '../services/authService';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, clearUser } = useContext(AuthContext);
  const userName = user?.name || user?.username || user?.email || 'Guest';

  const handleLogout = () => {
    authService.logout();
    clearUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to={user ? "/dashboard" : "/login"}>facebook</Link>
      </div>
      <div className="navbar-links">
        {user ? (
          <>
            <span>Welcome, {userName}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
