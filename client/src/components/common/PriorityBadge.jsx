import React from 'react';
import { AlertOctagon, ShieldAlert, ArrowDown } from 'lucide-react';

const PriorityBadge = ({ priority, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-medium gap-1',
    md: 'px-2.5 py-1 text-xs font-semibold gap-1.5',
    lg: 'px-3 py-1 text-sm font-semibold gap-2'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4'
  };

  switch (priority) {
    case 'High':
      return (
        <span
          className={`inline-flex items-center rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/30 ${sizeClasses[size]}`}
        >
          <AlertOctagon className={iconSizes[size]} />
          High Priority
        </span>
      );
    case 'Medium':
      return (
        <span
          className={`inline-flex items-center rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 ${sizeClasses[size]}`}
        >
          <ShieldAlert className={iconSizes[size]} />
          Medium Priority
        </span>
      );
    case 'Low':
      return (
        <span
          className={`inline-flex items-center rounded-md bg-slate-800 text-slate-400 border border-slate-700 ${sizeClasses[size]}`}
        >
          <ArrowDown className={iconSizes[size]} />
          Low Priority
        </span>
      );
    default:
      return (
        <span className={`inline-flex items-center rounded-md bg-slate-800 text-slate-400 ${sizeClasses[size]}`}>
          {priority}
        </span>
      );
  }
};

export default PriorityBadge;
