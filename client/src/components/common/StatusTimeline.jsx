import React from 'react';
import { Clock, CheckCircle2, AlertCircle, FileText, User } from 'lucide-react';
import StatusBadge from './StatusBadge';

const StatusTimeline = ({ timeline = [] }) => {
  if (!timeline || timeline.length === 0) {
    return <p className="text-sm text-slate-500 italic">No history available.</p>;
  }

  return (
    <div className="relative pl-6 border-l-2 border-slate-800 space-y-6">
      {timeline.map((event, index) => (
        <div key={index} className="relative group">
          {/* Dot Icon */}
          <div className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 shadow-md">
            {event.status === 'Resolved' ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : event.status === 'Rejected' ? (
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-amber-400" />
            )}
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 transition-colors hover:border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <StatusBadge status={event.status} size="sm" />
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date(event.timestamp).toLocaleString()}
              </span>
            </div>

            {event.note && (
              <p className="text-xs text-slate-300 flex items-start gap-1.5 mt-1">
                <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{event.note}</span>
              </p>
            )}

            <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1">
              <User className="w-3 h-3" />
              Updated by: <span className="text-slate-400 font-medium">{event.updatedBy || 'System'}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatusTimeline;
