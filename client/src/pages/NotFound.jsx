import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page">
      <h1 className="page-title">404</h1>
      <p className="muted">Page not found.</p>
      <Link to="/" className="btn">Go Home</Link>
    </div>
  );
}

