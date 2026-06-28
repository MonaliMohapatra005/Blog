import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
});

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search/filter inputs
  const [q, setQ] = useState(''); // search term (title/content/category)
  const [category, setCategory] = useState(''); // exact category filter (backend)
  const [sort, setSort] = useState('newest'); // newest|oldest

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const hasActiveFilters = useMemo(() => {
    return Boolean((q && q.trim()) || (category && category.trim()));
  }, [q, category]);

  // Reset to first page when filters/sort change
  useEffect(() => {
    setPage(1);
  }, [q, category, sort]);

  useEffect(() => {
    const t = setTimeout(() => {
      (async () => {
        try {
          setLoading(true);
          setError('');

          const params = {
            q: q || undefined,
            category: category || undefined,
            sort,
            page,
            limit: 9,
          };

          const res = await api.get('/api/blogs', { params });
          setBlogs(res.data.blogs || []);
          setTotalPages(res.data.totalPages || 1);
        } catch (e) {
          setError('Failed to load blogs');
        } finally {
          setLoading(false);
        }
      })();
    }, 400);

    return () => clearTimeout(t);
  }, [q, category, sort, page]);

  if (loading) return <div className="page">Loading...</div>;
  if (error) return <div className="page error">{error}</div>;

  return (
    <div className="page">
      <div className="home-header">
        <h1 className="page-title">Latest Blogs</h1>
        {hasActiveFilters ? (
          <div className="muted home-subtitle">Filtered results</div>
        ) : null}
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label>
            <span>Search by Title</span>
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Type to search title/content/category..."
            />
          </label>
        </div>

        <div className="filter-group">
          <label>
            <span>Search by Category</span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Tech, Travel"
            />
          </label>
        </div>

        <div className="filter-group filter-sort">
          <label>
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Latest</option>
              <option value="oldest">Oldest</option>
            </select>
          </label>
        </div>

        <div className="filter-actions">
          <button
            type="button"
            className="btn secondary small"
            onClick={() => {
              setQ('');
              setCategory('');
              setSort('newest');
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {blogs.length === 0 ? <div className="empty">No blogs found.</div> : null}

      <div className="grid">
        {blogs.map((b) => (
          <Link key={b._id} to={`/blogs/${b._id}`} className="card">
            {b.image ? <img className="card-image" src={b.image} alt={b.title} /> : null}
            <div className="card-body">
              <h3 className="card-title">{b.title}</h3>
              <p className="card-meta">
                {b.category} • {b.author?.name}
              </p>
              <p className="card-snippet">{(b.content || '').slice(0, 120)}...</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="pagination">
        <button
          type="button"
          className="btn secondary small"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          Prev
        </button>

        <div className="page-indicator">
          Page <b>{page}</b> of <b>{totalPages}</b>
        </div>

        <button
          type="button"
          className="btn secondary small"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}


