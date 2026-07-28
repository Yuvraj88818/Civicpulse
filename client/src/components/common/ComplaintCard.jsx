import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Image as ImageIcon, Edit3, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const ComplaintCard = ({ complaint, onEdit, onDelete, isAdmin = false }) => {
  const {
    _id,
    complaintId,
    title,
    category,
    location,
    status,
    priority,
    image,
    createdAt,
    description
  } = complaint;

  const detailPath = isAdmin ? `/admin/complaints/${_id}` : `/citizen/complaints/${_id}`;

  return (
    <div className="glass-panel-interactive rounded-2xl p-5 flex flex-col justify-between h-full group">
      <div>
        {/* Card Top: ID, Status, Priority */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
            {complaintId}
          </span>
          <div className="flex items-center gap-2">
            <PriorityBadge priority={priority} size="sm" />
            <StatusBadge status={status} size="sm" />
          </div>
        </div>

        {/* Title & Category */}
        <h4 className="text-base font-semibold text-slate-100 mb-2 group-hover:text-indigo-300 transition-colors line-clamp-1">
          {title}
        </h4>
        
        <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Info Grid: Category, Location */}
        <div className="space-y-2 mb-4 text-xs text-slate-400 border-t border-b border-slate-800/80 py-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">Category:</span>
            <span className="font-medium text-slate-300">{category}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-500" /> Location:
            </span>
            <span className="font-medium text-slate-300 truncate max-w-[180px]">
              {location?.address || 'Metropolis'}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer: Date, Image indicator, Action buttons */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(createdAt).toLocaleDateString()}
          </span>
          {image && (
            <span className="flex items-center gap-1 text-indigo-400" title="Has image attachment">
              <ImageIcon className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!isAdmin && status === 'Pending' && onEdit && (
            <button
              onClick={() => onEdit(complaint)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Edit Complaint"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}

          {!isAdmin && status === 'Pending' && onDelete && (
            <button
              onClick={() => onDelete(complaint)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Delete Complaint"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          <Link
            to={detailPath}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors pl-2"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComplaintCard;
