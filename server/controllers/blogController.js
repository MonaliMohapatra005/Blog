const Blog = require('../models/Blog');
const asyncHandler = require('../utils/asyncHandler');
const imageUrl = require('../utils/imageUrl');

// GET /api/blogs
// Supports: q (search title/content), category, sort (newest|oldest), page, limit
exports.getAllBlogs = asyncHandler(async (req, res) => {
  const {
    q,
    category,
    sort = 'newest',
    page = 1,
    limit = 9,
  } = req.query;

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.max(parseInt(limit, 10) || 9, 1);
  const skip = (pageNum - 1) * limitNum;

  const filter = {};

  if (category && category.trim()) {
    filter.category = category.trim();
  }

  if (q && q.trim()) {
    const query = q.trim();
    // Search title and category (plus content text if present)
    filter.$or = [
      { title: { $regex: query, $options: 'i' } },
      { category: { $regex: query, $options: 'i' } },
      { content: { $regex: query, $options: 'i' } },
    ];
  }

  const sortStage = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

  const [total, blogs] = await Promise.all([
    Blog.countDocuments(filter),
    Blog.find(filter)
      .populate('author', 'name email profileImage')
      .sort(sortStage)
      .skip(skip)
      .limit(limitNum),
  ]);

  res.json({
    blogs,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.max(Math.ceil(total / limitNum), 1),
  });
});



// GET /api/blogs/:id
exports.getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate(
    'author',
    'name email profileImage'
  );

  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  res.json({ blog });
});

// POST /api/blogs
exports.createBlog = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    return res.status(400).json({ message: 'title, content, and category are required' });
  }

  // Multer: file field name is `image`
  const uploadedFile = req.file;
  const imagePath = uploadedFile ? imageUrl(uploadedFile.filename) : '';

  const blog = await Blog.create({
    title: title.trim(),
    content,
    category: category.trim(),
    image: imagePath,
    author: req.user.id,
    likes: [],
  });


  const populated = await Blog.findById(blog._id).populate(
    'author',
    'name email profileImage'
  );

  res.status(201).json({ blog: populated });
});

// PUT /api/blogs/:id
exports.updateBlog = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;

  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  if (blog.author.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden: cannot edit this blog' });
  }

  if (title !== undefined) blog.title = title.trim();
  if (content !== undefined) blog.content = content;
  if (category !== undefined) blog.category = category.trim();

  // Only replace image if new file uploaded
  if (req.file) {
    blog.image = imageUrl(req.file.filename);
  }

  await blog.save();


  const populated = await Blog.findById(blog._id).populate(
    'author',
    'name email profileImage'
  );

  res.json({ blog: populated });
});

// DELETE /api/blogs/:id
exports.deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  if (blog.author.toString() !== req.user.id) {
    return res.status(403).json({ message: 'Forbidden: cannot delete this blog' });
  }

  await Blog.deleteOne({ _id: blog._id });
  res.json({ message: 'Blog deleted' });
});

// GET blogs by logged in user
exports.getMyBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ author: req.user.id })
    .populate('author', 'name email profileImage')
    .sort({ createdAt: -1 });

  res.json({ blogs });
});

