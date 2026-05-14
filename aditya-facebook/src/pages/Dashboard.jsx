import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="dashboard-container">Loading...</div>;
  }

  const userName = user?.name || user?.username || '';

  return (
    <div className="dashboard-container">
      <div className="dashboard-hero">
        <div>
          <p className="dashboard-subtitle">Welcome back</p>
          <h1 className="dashboard-title">Welcome to your Dashboard</h1>
          {userName && <p className="dashboard-welcome">Great to see you again, {userName}.</p>}
          <p className="dashboard-text">
            This is where you can quickly access your activity, view updates, and manage your profile.
          </p>
        </div>
        <div className="dashboard-hero-card">
          <p className="hero-card-label">Your current status</p>
          <h2 className="hero-card-value">Active</h2>
          <p className="hero-card-note">All systems are running smoothly.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stats-card">
          <h3>Recent activity</h3>
          <p>Nothing new yet — start exploring your feed and connect with friends.</p>
        </div>
        <div className="stats-card">
          <h3>Profile progress</h3>
          <p>Your profile is almost ready. Add more details to improve your presence.</p>
        </div>
        <div className="stats-card">
          <h3>Recommended</h3>
          <p>Check out the latest updates from your network and stay connected.</p>
        </div>
      </div>

      <div className="feed">
        <div className="welcome-card">
          <h3>Dashboard overview</h3>
          <p>You have successfully logged in. Start connecting with friends!</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
