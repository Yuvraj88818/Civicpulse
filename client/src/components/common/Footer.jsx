import React from 'react';
import { Building2, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#080B12] border-t border-slate-800/80 py-8 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-indigo-400" />
          <span className="font-semibold text-slate-300">CivicPulse Municipal Platform</span>
          <span className="text-slate-600">|</span>
          <span>Full-Stack SaaS Architecture</span>
        </div>

        <div className="flex items-center gap-6 text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            256-Bit Encrypted & Role-Protected
          </span>
          <span>&copy; {new Date().getFullYear()} Municipal Corporation</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
