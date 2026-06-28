const express = require('express');
const auth = require('../middleware/auth');
const {
  createComment,
  getCommentsByBlog,
  deleteComment,
} = require('../controllers/commentController');

const router = express.Router();

router.post('/:blogId', auth, createComment);
router.get('/:blogId', getCommentsByBlog);
router.delete('/:id', auth, deleteComment);

module.exports = router;

