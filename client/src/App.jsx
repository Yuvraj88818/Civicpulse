import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Spinner from './components/common/Spinner';

// Layouts
import MainLayout from './layouts/MainLayout';
import CitizenLayout from './layouts/CitizenLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import NotFound from './pages/public/NotFound';

// Citizen Pages
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import SubmitComplaint from './pages/citizen/SubmitComplaint';
import MyComplaints from './pages/citizen/MyComplaints';
import ComplaintDetails from './pages/citizen/ComplaintDetails';
import Profile from './pages/citizen/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageComplaints from './pages/admin/ManageComplaints';
import ManageUsers from './pages/admin/ManageUsers';
import Analytics from './pages/admin/Analytics';
import AdminComplaintDetails from './pages/admin/AdminComplaintDetails';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner text="Authenticating session..." /></div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Auth Guard Wrapper (redirects away from login/register if already logged in)
const AuthGuard = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner /></div>;
  if (isAuthenticated) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/citizen/dashboard'} replace />;
  }
  return children;
};

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/about" element={<MainLayout><About /></MainLayout>} />
      <Route path="/login" element={<AuthGuard><MainLayout><Login /></MainLayout></AuthGuard>} />
      <Route path="/register" element={<AuthGuard><MainLayout><Register /></MainLayout></AuthGuard>} />

      {/* Citizen Portal (Protected) */}
      <Route path="/citizen/dashboard" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenLayout><CitizenDashboard /></CitizenLayout></ProtectedRoute>} />
      <Route path="/citizen/submit-complaint" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenLayout><SubmitComplaint /></CitizenLayout></ProtectedRoute>} />
      <Route path="/citizen/my-complaints" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenLayout><MyComplaints /></CitizenLayout></ProtectedRoute>} />
      <Route path="/citizen/complaints/:id" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenLayout><ComplaintDetails /></CitizenLayout></ProtectedRoute>} />
      <Route path="/citizen/profile" element={<ProtectedRoute allowedRoles={['citizen']}><CitizenLayout><Profile /></CitizenLayout></ProtectedRoute>} />

      {/* Admin Portal (Protected) */}
      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><ManageComplaints /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/complaints/:id" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><AdminComplaintDetails /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><ManageUsers /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><Analytics /></AdminLayout></ProtectedRoute>} />

      {/* Admin Profile (shares Citizen's layout logic but inside admin wrapper) */}
      <Route path="/admin/profile" element={<ProtectedRoute allowedRoles={['admin']}><AdminLayout><Profile /></AdminLayout></ProtectedRoute>} />

      {/* 404 Route */}
      <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
    </Routes>
  );
}

export default App;
