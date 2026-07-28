import React from 'react';
import { Loader2 } from 'lucide-react';

const Spinner = ({ size = 'md', text = 'Loading data...' }) => {
  const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[160px]">
      <Loader2 className={`${sizeMap[size]} text-indigo-500 animate-spin mb-3`} />
      {text && <p className="text-xs font-medium text-slate-400 tracking-wide">{text}</p>}
    </div>
  );
};

export default Spinner;
