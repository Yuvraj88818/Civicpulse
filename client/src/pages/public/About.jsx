import React from 'react';
import { ShieldCheck, Database, Server, Cpu, Code2, Lock } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
          About CivicPulse Municipal Architecture
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          CivicPulse is an enterprise-grade full-stack municipal management application designed following industry standard MVC principles and production software engineering practices.
        </p>
      </div>

      {/* Tech Stack Specs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3 text-indigo-400">
            <Server className="w-6 h-6" />
            <h3 className="text-lg font-semibold text-slate-100">Backend & API Engine</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Node.js Runtime & Express.js MVC Controller Routing
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              MongoDB Database with Mongoose Schemas & Aggregation Pipelines
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Stateless JWT (JSON Web Token) Auth & Bcrypt Password Hashing
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              Multer Middleware for File Upload Processing & Storage
            </li>
          </ul>
        </div>

        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-3 text-emerald-400">
            <Code2 className="w-6 h-6" />
            <h3 className="text-lg font-semibold text-slate-100">Frontend & SaaS UI</h3>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              React 18 + Vite with Functional Component Hooks & Context APIs
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Tailwind CSS Dark Mode Design System & Glassmorphic Surfaces
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Recharts Data Visualization Engine (Bar, Pie, Area Analytics)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Lucide Vector Icon Library & Custom Responsive Drawer Layouts
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
