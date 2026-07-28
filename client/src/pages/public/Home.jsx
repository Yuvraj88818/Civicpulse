import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Users,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <div className="space-y-16 py-4">
      {/* Demo Credentials Quick Box */}
      <div className="glass-panel border-indigo-500/30 bg-indigo-950/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100">Live Demo Quick Access Credentials</h4>
            <p className="text-xs text-slate-400">
              Admin: <code className="text-indigo-300 font-mono">admin@civicpulse.gov</code> / <code className="text-indigo-300 font-mono">admin123</code> | 
              Citizen: <code className="text-indigo-300 font-mono font-bold">john.doe@example.com</code> / <code className="text-indigo-300 font-mono font-bold">citizen123</code>
            </p>
          </div>
        </div>
        <Link to="/login" className="btn-secondary py-1.5 px-4 text-xs shrink-0">
          Try Live Demo
        </Link>
      </div>

      {/* Hero Section */}
      <div className="relative text-center max-w-4xl mx-auto space-y-6 pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5" />
          Next-Generation Municipal SaaS Infrastructure
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-tight">
          Transforming Civic Governance with <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Real-Time Intelligence</span>
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          CivicPulse empowers citizens to report public infrastructure issues effortlessly while giving municipal officers data-driven oversight, priority routing, and rapid resolution tracking.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {isAuthenticated ? (
            <Link
              to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'}
              className="btn-primary py-3 px-6 text-sm gap-2 shadow-lg shadow-indigo-600/30"
            >
              Access Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <>
              <Link to="/register" className="btn-primary py-3 px-6 text-sm gap-2 shadow-lg shadow-indigo-600/30">
                Register New Complaint
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="btn-secondary py-3 px-6 text-sm">
                Sign In to Account
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Quick Metrics Counter */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        <div className="glass-panel p-5 rounded-2xl text-center">
          <div className="text-3xl font-extrabold text-indigo-400 mb-1">98.4%</div>
          <div className="text-xs text-slate-400 font-medium">Resolution Success Rate</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl text-center">
          <div className="text-3xl font-extrabold text-emerald-400 mb-1">&lt; 24h</div>
          <div className="text-xs text-slate-400 font-medium">Average Response Time</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl text-center">
          <div className="text-3xl font-extrabold text-amber-400 mb-1">10+</div>
          <div className="text-xs text-slate-400 font-medium">Municipal Service Sectors</div>
        </div>
        <div className="glass-panel p-5 rounded-2xl text-center">
          <div className="text-3xl font-extrabold text-violet-400 mb-1">100%</div>
          <div className="text-xs text-slate-400 font-medium">Audit-Compliant Transparency</div>
        </div>
      </div>

      {/* Core Workflow Pillars */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-100">How CivicPulse Works</h2>
          <p className="text-sm text-slate-400 mt-1">A streamlined end-to-end process from grievance to verified resolution</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Report & Attach Evidence</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Citizens submit issue location, select sector category (Roads, Waste, Water, Lights), and upload photographic evidence directly from mobile or desktop.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Smart Priority Dispatch</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Municipal administrators inspect complaint queues, assign priority ratings (Low, Medium, High), and dispatch specialized engineering crews.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h3 className="text-lg font-semibold text-slate-100">Transparent Resolution</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-time status updates (Pending, In Progress, Resolved) log transparent timestamped entries in the complaint audit timeline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
