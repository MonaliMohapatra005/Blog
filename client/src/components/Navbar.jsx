import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          MERN Blog
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          {!token ? (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/my-blogs">My Blogs</NavLink>
              <NavLink to="/profile">Profile</NavLink>
              <button className="link-button" onClick={onLogout} type="button">
                Logout
              </button>
              <NavLink to="/logout" className="nav-hidden">
                Logout
              </NavLink>
            </>
          )}

        </nav>

        {user?.profileImage ? (
          <img className="avatar" src={user.profileImage} alt="profile" />
        ) : null}
      </div>
    </header>
  );
}

