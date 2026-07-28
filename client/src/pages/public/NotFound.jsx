import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-6">
        <ShieldAlert className="w-10 h-10" />
      </div>
      <h1 className="text-6xl font-extrabold text-slate-100 tracking-tighter mb-2">404</h1>
      <h2 className="text-xl font-semibold text-slate-300 mb-4">Resource Not Found</h2>
      <p className="text-sm text-slate-400 max-w-md mx-auto mb-8">
        The municipal record or page you are looking for does not exist, has been removed, or you do not have authorization to view it.
      </p>
      <Link to="/" className="btn-primary inline-flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" />
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;
