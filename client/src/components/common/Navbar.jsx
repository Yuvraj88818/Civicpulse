import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, LogOut, User as UserIcon, LayoutDashboard, Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-slate-100 tracking-tight leading-none group-hover:text-indigo-300 transition-colors">
                  CivicPulse
                </span>
                <span className="text-[10px] font-medium text-slate-400 tracking-widest uppercase mt-0.5">
                  Municipal System
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              About Platform
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-4 pl-4 border-l border-slate-800">
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'}
                  className="btn-secondary py-1.5 px-3 text-xs gap-1.5"
                >
                  <LayoutDashboard className="w-4 h-4 text-indigo-400" />
                  Dashboard
                </Link>

                <div className="flex items-center gap-2.5 bg-slate-900/80 border border-slate-800 py-1 px-3 rounded-full">
                  <div className="w-7 h-7 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold border border-indigo-500/30">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="text-xs">
                    <span className="font-semibold text-slate-200 block max-w-[120px] truncate">{user?.name}</span>
                    <span className="text-[10px] text-indigo-400 font-mono capitalize flex items-center gap-0.5">
                      {user?.role === 'admin' && <Shield className="w-2.5 h-2.5" />}
                      {user?.role}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                <Link to="/login" className="btn-secondary py-1.5 px-4 text-xs">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary py-1.5 px-4 text-xs">
                  Register Account
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#0B0F17] px-4 pt-2 pb-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-300 py-2"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-300 py-2"
          >
            About Platform
          </Link>

          {isAuthenticated ? (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="text-xs text-slate-400 font-semibold mb-1">Logged in as {user?.name}</div>
              <Link
                to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full text-xs py-2"
              >
                Go to Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-secondary w-full text-xs py-2 text-rose-400">
                Log Out
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary w-full text-xs text-center py-2"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full text-xs text-center py-2"
              >
                Register Account
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
