import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';


const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
});

export default function BlogDetails() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const tokenUserId = user?._id;

  const onDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await api.delete(`/api/comments/${commentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete comment');
    }
  };



  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/api/blogs/${id}`);
      setBlog(res.data.blog);

      const cRes = await api.get(`/api/comments/${id}`);
      setComments(cRes.data.comments || []);
    } catch (e) {
      setError('Failed to load blog');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onAddComment = async (e) => {
    e.preventDefault();

    setSubmitting(true);

    setError('');
    try {
      await api.post(
        `/api/comments/${id}`,
        { comment: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCommentText('');
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="page">Loading...</div>;
  if (error) return <div className="page error">{error}</div>;
  if (!blog) return <div className="page">Blog not found</div>;

  return (
    <div className="page detail-page">
      <article className="detail">
        <h1 className="detail-title">{blog.title}</h1>
        <p className="detail-meta">
          {blog.category} • by {blog.author?.name} • {new Date(blog.createdAt).toLocaleString()}
        </p>
        {blog.image ? <img className="detail-image" src={blog.image} alt={blog.title} /> : null}
        <div className="detail-content">{blog.content}</div>
      </article>

      <section className="comments">
        <h2>Comments</h2>

        {token ? (
          <form className="comment-form" onSubmit={onAddComment}>
            <textarea
              rows={4}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              required
            />
            <button className="btn" disabled={submitting} type="submit">
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </form>
        ) : (
          <div className="hint">Login to post comments.</div>
        )}

        {comments.length === 0 ? <div className="empty">No comments yet.</div> : null}

        <div className="comment-list">
          {comments.map((c) => (
            <div key={c._id} className="comment">
              <div className="comment-head">
                <div className="comment-user">{c.user?.name}</div>
                <div className="comment-date">{new Date(c.createdAt).toLocaleString()}</div>
              </div>
              <div className="comment-body">{c.comment}</div>
              {c.user?._id && c.user._id === tokenUserId ? (
                <div className="comment-actions">
                  <button
                    className="btn secondary small"
                    type="button"
                    onClick={() => onDeleteComment(c._id)}
                  >
                    Delete
                  </button>
                </div>
              ) : null}
            </div>

          ))}
        </div>
      </section>
    </div>
  );
}

