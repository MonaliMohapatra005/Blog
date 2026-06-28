# MERN Blog Platform

## Project Overview
A full-stack **MERN** (MongoDB, Express, React, Node.js) blogging platform with:
- JWT authentication
- Blog CRUD (create/update/delete)
- Blog search + filtering + sorting + pagination
- Comments with protected create/delete

## Features
- **Authentication (JWT)**: register, login, protected routes
- **Blogs**
  - Create blog with optional image upload
  - Read blog list and single blog details
  - Update and delete owned blogs
  - View author info (populated)
- **Search & Filter** (Home page)
  - Search across **title/content/category** (case-insensitive)
  - Filter by **category** (exact match)
  - Sort **Latest** / **Oldest**
  - **Pagination**
  - **Debounced** search requests
- **Comments**
  - Public read comments for a blog
  - Authenticated create comment
  - Authenticated delete comment (only for the owner)
- **Responsive UI** via CSS breakpoints
- **Centralized error handling** on the backend

## Folder Structure

### Root
- `blog-platform/README.md`
- `blog-platform/TODO.md`
- `blog-platform/client/` (React frontend)
- `blog-platform/server/` (Express backend)

### Backend (`server/`)
- `models/` : Mongoose models
  - `User.js`, `Blog.js`, `Comment.js`
- `controllers/` : route handlers
  - `authController.js`, `blogController.js`, `commentController.js`
- `routes/` : Express routers
  - `authRoutes.js`, `blogRoutes.js`, `commentRoutes.js`
- `middleware/`
  - `auth.js` (JWT auth)
  - `uploadMiddleware.js` and multer config
  - `errorHandler.js` and `notFound.js`
- `utils/`
  - `asyncHandler.js`, `imageUrl.js`

### Frontend (`client/`)
- `src/pages/`
  - `Home.jsx` (search/filter/sort/pagination)
  - `BlogDetails.jsx` (blog + comments)
  - `CreateBlog.jsx`, `EditBlog.jsx`
  - `MyBlogs.jsx`, `Profile.jsx`, `Dashboard.jsx`
  - `Login.jsx`, `Register.jsx`, `Logout.jsx`, `NotFound.jsx`
- `src/context/`
  - `AuthContext.jsx` (token + user profile)
  - `RequireAuth.jsx` (route protection)
- `src/components/`
  - `Navbar.jsx`, `Sidebar.jsx`, `Footer.jsx`
- `src/services/`
  - `api.js` (axios instance helper)

## REST API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile` *(protected)*

### Blogs
- `GET /api/blogs`
  - Query params:
    - `q` (search term; matches title/content/category)
    - `category` (exact match)
    - `sort`: `newest` | `oldest`
    - `page`, `limit`
- `GET /api/blogs/:id`
- `GET /api/blogs/my` *(protected; owned blogs only)*
- `POST /api/blogs` *(protected; multipart with optional image)*
- `PUT /api/blogs/:id` *(protected; owned only)*
- `DELETE /api/blogs/:id` *(protected; owned only)*

### Comments
- `GET /api/comments/:blogId`
- `POST /api/comments/:blogId` *(protected)*
- `DELETE /api/comments/:id` *(protected; owner only)*

## Installation

### 1) Install dependencies
From `blog-platform/`:
- Backend:
  - `cd server && npm install`
- Frontend:
  - `cd client && npm install`

### 2) Run
- Start backend:
  - `cd server && npm run dev`
- Start frontend:
  - `cd client && npm run dev`

## Environment Variables

### Backend (`server/`)
Create a `.env` file in `blog-platform/server/` with:
- `MONGODB_URI`=your_mongodb_connection_string
- `JWT_SECRET`=your_jwt_secret
- `JWT_EXPIRES_IN`=optional (default: `7d`)
- `PORT`=optional (default: `5000`)

> The app also includes `dotenv` usage in `server/index.js`.

## Screenshots (Placeholder)
Add screenshots here in the future, for example:
- `screenshots/home.png`
- `screenshots/blog-details.png`
- `screenshots/login.png`

## How to Add Sample Data (MongoDB)

### Option A: Add sample data manually (recommended for first run)
1. Start MongoDB locally (or ensure your MongoDB Atlas connection works).
2. Start the server:
   - `cd server && npm run dev`
3. Use MongoDB Compass / Atlas UI to insert documents into:
   - `users`
   - `blogs`
   - `comments`

### Option B: Use a simple seed script
Create a file: `server/seed.js` and run it with Node.

**seed.js (example)**
```js
// server/seed.js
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
```

**Important (password hashing)**: your `User` model expects hashed passwords because login compares with `bcryptjs`. The seed above uses plain passwords and is only a starting point.

If you want, I can generate a corrected `seed.js` that hashes passwords using `bcryptjs`.

### Sample Data Summary
After seeding, you can test:
- Home search: use query like `mongo`, `travel`, or `welcome`
- Category filter: use `Tech` or `Travel`
- Sort: Latest/Oldest
- Pagination: default `limit=9`
- Blog details: click a blog and add/delete comments (requires login)


## Performance / Security Notes (Current)
- Uses JWT for protected actions
- Search uses MongoDB regex with case-insensitive matching
- Pagination uses `skip` + `limit`
- Error handling is centralized

## Future Improvements
- Add indexes for faster search/filter queries
- Improve search UX (e.g., separate Title vs Category search fields)
- Add rate limiting and stricter input validation
- Reduce duplicated axios instances by centralizing API client
- Add UI enhancements (likes/bookmarks/popular/related, dark mode, skeleton loaders)

