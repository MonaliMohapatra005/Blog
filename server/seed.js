require('dotenv').config();
const mongoose = require('mongoose');

const User = require('./models/User');
const Blog = require('./models/Blog');
const Comment = require('./models/Comment');

(async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error('MONGODB_URI is required');

  await mongoose.connect(mongoUri);

  // NOTE: Password should be hashed. This seed uses a simple placeholder user only if you handle hashing.
  // Best practice: extend seed to hash passwords with bcryptjs.

  await Comment.deleteMany({});
  await Blog.deleteMany({});
  await User.deleteMany({});

  // Create users
  const users = await User.insertMany([
    {
      name: 'Alice Writer',
      email: 'alice@example.com',
      password: 'password123',
      profileImage: '',
    },
    {
      name: 'Bob Tech',
      email: 'bob@example.com',
      password: 'password123',
      profileImage: '',
    },
  ]);

  // Create blogs
  const blogs = await Blog.insertMany([
    {
      title: 'Welcome to MERN Blogging',
      content: 'This is a sample blog post content for testing search, filters, and pagination.',
      category: 'Tech',
      image: '',
      author: users[0]._id,
      likes: [],
    },
    {
      title: 'Travel Tips: Minimal Packing',
      content: 'Category: Travel. Search should match title/content/category.',
      category: 'Travel',
      image: '',
      author: users[1]._id,
      likes: [],
    },
    {
      title: 'MongoDB in Practice',
      content: 'MongoDB querying, filtering, and regex search are great for demos.',
      category: 'Tech',
      image: '',
      author: users[1]._id,
      likes: [],
    },
  ]);

  // Create comments
  await Comment.insertMany([
    {
      comment: 'Great post! Helpful for my project.',
      blog: blogs[0]._id,
      user: users[1]._id,
    },
    {
      comment: 'Nice writing—search works as expected.',
      blog: blogs[1]._id,
      user: users[0]._id,
    },
  ]);

  console.log('Seed complete');
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
