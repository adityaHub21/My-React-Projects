import React from 'react';
import authService from '../services/authService';

const Home = () => {
  const user = authService.getCurrentUser();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Home Feed</h1>
        <div className="post-creator">
          <p>What's on your mind, {user?.username || user?.email}?</p>
        </div>
        <div className="posts">
          <div className="post-placeholder">
            <h3>Welcome to Facebook</h3>
            <p>This is your home feed. Start connecting with friends!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
