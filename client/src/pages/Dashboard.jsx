import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <div className="panel">
        <div className="panel-title">Welcome, {user?.name}</div>
        <div className="panel-body">
          <p>Your latest actions:</p>
          <div className="actions">
            <Link to="/blogs/new" className="btn">Create a new blog</Link>
            <Link to="/my-blogs" className="btn secondary">Manage my blogs</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

