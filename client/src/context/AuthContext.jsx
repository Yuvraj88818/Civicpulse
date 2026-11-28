import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('civicpulse_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('civicpulse_token') || null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const fetchUserOnLoad = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/profile');
          setUser(res.data.data);
          localStorage.setItem('civicpulse_user', JSON.stringify(res.data.data));
        } catch (error) {
          console.error('[Auth Error] Session verification failed:', error);
          logoutSilently();
        }
      }
      setLoading(false);
    };

    fetchUserOnLoad();
  }, [token]);

  const logoutSilently = () => {
    localStorage.removeItem('civicpulse_token');
    localStorage.removeItem('civicpulse_user');
    setToken(null);
    setUser(null);
  };

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token: jwtToken, ...userData } = res.data.data;

      localStorage.setItem('civicpulse_token', jwtToken);
      localStorage.setItem('civicpulse_user', JSON.stringify(userData));

      setToken(jwtToken);
      setUser(userData);

      addToast(`Welcome back, ${userData.name}!`, 'success');
      return userData;
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        (!error.response
          ? 'Cannot reach the server. If the backend is waking up on Render, please wait 30 seconds and try again.'
          : 'Login failed. Check your credentials.');
      addToast(msg, 'error');
      throw new Error(msg);
    }
  };

  const register = async (formData) => {
    try {
      const res = await api.post('/auth/register', formData);
      const { token: jwtToken, ...userData } = res.data.data;

      localStorage.setItem('civicpulse_token', jwtToken);
      localStorage.setItem('civicpulse_user', JSON.stringify(userData));

      setToken(jwtToken);
      setUser(userData);

      addToast('Account registered successfully!', 'success');
      return userData;
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        (!error.response
          ? 'Cannot reach the server. If the backend is waking up on Render, please wait 30 seconds and try again.'
          : 'Registration failed.');
      addToast(msg, 'error');
      throw new Error(msg);
    }
  };

  const logout = () => {
    logoutSilently();
    addToast('Logged out successfully.', 'info');
  };

  const updateProfile = async (profileData) => {
    try {
      const res = await api.put('/auth/profile', profileData);
      const updatedUser = res.data.data;
      setUser(updatedUser);
      localStorage.setItem('civicpulse_user', JSON.stringify(updatedUser));
      addToast('Profile updated successfully!', 'success');
      return updatedUser;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update profile.';
      addToast(msg, 'error');
      throw new Error(msg);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      await api.put('/auth/change-password', { currentPassword, newPassword });
      addToast('Password updated successfully!', 'success');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to change password.';
      addToast(msg, 'error');
      throw new Error(msg);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
        changePassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
