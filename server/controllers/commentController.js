const Comment = require('../models/Comment');
const Blog = require('../models/Blog');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/comments/:blogId
exports.createComment = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const { comment } = req.body;

  if (!comment || !comment.trim()) {
    return res.status(400).json({ message: 'comment is required' });
  }

  const blogExists = await Blog.findById(blogId);
  if (!blogExists) return res.status(404).json({ message: 'Blog not found' });

  const created = await Comment.create({
    comment: comment.trim(),
    blog: blogId,
    user: req.user.id,
  });

  const populated = await Comment.findById(created._id).populate(
    'user',
    'name email profileImage'
  );

  res.status(201).json({ comment: populated });
});

// GET /api/comments/:blogId
exports.getCommentsByBlog = asyncHandler(async (req, res) => {
  const { blogId } = req.params;

  const comments = await Comment.find({ blog: blogId })
    .populate('user', 'name email profileImage')
    .sort({ createdAt: -1 });

  res.json({ comments });
});

// DELETE /api/comments/:id
exports.deleteComment = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const comment = await Comment.findById(id);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });

  if (comment.user.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden: cannot delete this comment' });
  }

  await Comment.deleteOne({ _id: id });
  res.json({ message: 'Comment deleted' });
});

