const express = require('express');
const auth = require('../middleware/auth');
const {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getMyBlogs,
} = require('../controllers/blogController');

const router = express.Router();

router.get('/', getAllBlogs);
router.get('/my', auth, getMyBlogs);
router.get('/:id', getBlogById);

const uploadImage = require('../middleware/uploadMiddleware');

router.post('/', auth, uploadImage, createBlog);
router.put('/:id', auth, uploadImage, updateBlog);
router.delete('/:id', auth, deleteBlog);


module.exports = router;

