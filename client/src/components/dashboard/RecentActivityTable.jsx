import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Calendar } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import PriorityBadge from '../common/PriorityBadge';

const RecentActivityTable = ({ complaints = [], isAdmin = false, onStatusChange }) => {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-6 text-center text-slate-500 text-sm">
        No recent complaint activity found.
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
        <div>
          <h3 className="text-base font-semibold text-slate-100">Recent Complaint Log</h3>
          <p className="text-xs text-slate-400">Latest issues submitted across municipal sectors</p>
        </div>
        <Link
          to={isAdmin ? '/admin/complaints' : '/citizen/my-complaints'}
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full custom-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title & Category</th>
              <th>Submitted By</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="font-mono text-xs text-indigo-400 font-semibold">{c.complaintId}</td>
                <td>
                  <div>
                    <div className="font-medium text-slate-200 line-clamp-1 max-w-[220px]">{c.title}</div>
                    <div className="text-xs text-slate-500">{c.category}</div>
                  </div>
                </td>
                <td className="text-slate-300 text-xs">{c.userId?.name || 'Citizen'}</td>
                <td>
                  <PriorityBadge priority={c.priority} size="sm" />
                </td>
                <td>
                  <StatusBadge status={c.status} size="sm" />
                </td>
                <td className="text-slate-400 text-xs">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                </td>
                <td className="text-right">
                  <Link
                    to={isAdmin ? `/admin/complaints/${c._id}` : `/citizen/complaints/${c._id}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 inline-flex items-center gap-1 text-xs transition-colors font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentActivityTable;
