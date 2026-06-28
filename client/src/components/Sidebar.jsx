import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Sidebar() {
  const { token } = useAuth();

  if (!token) return null;

  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <h3 className="sidebar-title">Quick links</h3>
        <NavLink to="/blogs/new" className="sidebar-link">
          Create Blog
        </NavLink>
        <NavLink to="/my-blogs" className="sidebar-link">
          My Blogs
        </NavLink>
        <NavLink to="/profile" className="sidebar-link">
          Profile
        </NavLink>
      </div>
    </aside>
  );
}

