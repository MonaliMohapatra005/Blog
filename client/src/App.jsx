import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Sidebar from './components/Sidebar.jsx';

import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateBlog from './pages/CreateBlog.jsx';
import EditBlog from './pages/EditBlog.jsx';
import BlogDetails from './pages/BlogDetails.jsx';
import MyBlogs from './pages/MyBlogs.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';
import Logout from './pages/Logout.jsx';

import RequireAuth from './context/RequireAuth.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <div className="app-layout">
        <Sidebar />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/dashboard"
              element={
                <RequireAuth>
                  <Dashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/blogs/new"
              element={
                <RequireAuth>
                  <CreateBlog />
                </RequireAuth>
              }
            />
            <Route
              path="/blogs/:id/edit"
              element={
                <RequireAuth>
                  <EditBlog />
                </RequireAuth>
              }
            />
            <Route path="/blogs/:id" element={<BlogDetails />} />
            <Route
              path="/my-blogs"
              element={
                <RequireAuth>
                  <MyBlogs />
                </RequireAuth>
              }
            />
            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <Profile />
                </RequireAuth>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  );
}

