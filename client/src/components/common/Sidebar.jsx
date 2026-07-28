import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  User,
  ShieldCheck,
  Users,
  BarChart3,
  Building2,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ role = 'citizen' }) => {
  const citizenLinks = [
    { name: 'Dashboard', path: '/citizen/dashboard', icon: LayoutDashboard },
    { name: 'Submit Complaint', path: '/citizen/submit-complaint', icon: PlusCircle },
    { name: 'My Complaints', path: '/citizen/my-complaints', icon: FileText },
    { name: 'Profile & Settings', path: '/citizen/profile', icon: User }
  ];

  const adminLinks = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Complaints', path: '/admin/complaints', icon: ShieldCheck },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Analytics & Reports', path: '/admin/analytics', icon: BarChart3 },
    { name: 'My Profile', path: '/citizen/profile', icon: User }
  ];

  const links = role === 'admin' ? adminLinks : citizenLinks;

  return (
    <aside className="w-64 shrink-0 bg-[#0E1422] border-r border-slate-800/80 min-h-[calc(100vh-4rem)] p-4 hidden md:flex flex-col justify-between">
      <div>
        {/* Role Tag Banner */}
        <div className="mb-6 px-3 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${role === 'admin' ? 'bg-rose-400 animate-pulse' : 'bg-emerald-400'}`} />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {role === 'admin' ? 'Admin Portal' : 'Citizen Portal'}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">v1.0</span>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 font-semibold shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <span>{link.name}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* System Footer Card */}
      <div className="mt-8 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-400">
        <div className="flex items-center gap-2 text-slate-300 font-semibold mb-1">
          <Building2 className="w-4 h-4 text-indigo-400" />
          Metropolis Municipal
        </div>
        <p className="text-[11px] text-slate-500 leading-tight">
          24/7 Civic Service Hotline & Resolution Portal.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
