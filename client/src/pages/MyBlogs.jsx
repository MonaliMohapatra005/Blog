import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
});

export default function MyBlogs() {
  const { token } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await api.get('/api/blogs/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBlogs(res.data.blogs || []);
      } catch (e) {
        setError('Failed to load your blogs');
      } finally {
        setLoading(false);
      }
    }
    if (token) load();
  }, [token]);

  if (loading) return <div className="page">Loading...</div>;
  if (error) return <div className="page error">{error}</div>;

  return (
    <div className="page">
      <h1 className="page-title">My Blogs</h1>

      {blogs.length === 0 ? <div className="empty">No blogs yet.</div> : null}

      <div className="grid">
        {blogs.map((b) => (
          <div key={b._id} className="card">
            {b.image ? <img className="card-image" src={b.image} alt={b.title} /> : null}
            <div className="card-body">
              <h3 className="card-title">{b.title}</h3>
              <p className="card-meta">{b.category}</p>
              <div className="card-actions">
                <Link to={`/blogs/${b._id}`} className="btn small">View</Link>
                <Link to={`/blogs/${b._id}/edit`} className="btn small secondary">Edit</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

