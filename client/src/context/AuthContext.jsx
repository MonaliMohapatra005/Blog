import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
});

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');



  const axiosWithAuth = useMemo(() => {
    const instance = api;

    // Clear any previous interceptor side-effects by creating a new instance
    instance.interceptors.request.handlers = [];

    instance.interceptors.request.use((config) => {
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    return instance;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);


  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      try {
        setLoading(true);
        if (!token) {
          if (!isMounted) return;
          setUser(null);
          return;
        }

        const res = await axiosWithAuth.get('/api/auth/profile');
        if (!isMounted) return;
        setUser(res.data.user);
      } catch (e) {
        if (!isMounted) return;
        setToken(null);
        localStorage.removeItem('token');
        setUser(null);
      } finally {
        if (!isMounted) return;
        setLoading(false);
      }
    }

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [token, axiosWithAuth]);


  const login = async ({ email, password }) => {
    setError('');
    setSuccess('');

    const res = await api.post('/api/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    setSuccess('Login successful');
    return res.data;
  };


  const register = async ({ name, email, password, profileImage }) => {
    setError('');
    setSuccess('');

    const res = await api.post('/api/auth/register', {
      name,
      email,
      password,
      profileImage: profileImage || '',
    });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);
    setSuccess('Account created successfully');
    return res.data;
  };


  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setError('');
    setSuccess('');
  };


  const value = {
    token,
    user,
    loading,
    error,
    success,
    login,
    register,
    logout,
    axiosWithAuth,
  };


  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

