// src/Dashboard.js
import React from 'react';

const Dashboard = () => {
  const token = localStorage.getItem('token');

  if (!token) {
    // Redirect to login if no token exists (user is not authenticated)
    window.location.href = '/login';
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the dashboard!</p>
    </div>
  );
};

export default Dashboard;
