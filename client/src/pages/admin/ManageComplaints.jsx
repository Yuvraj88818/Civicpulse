import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Spinner from '../../components/common/Spinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import EmptyState from '../../components/common/EmptyState';
import { Search, Filter, Download, ArrowRight, Calendar } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Roads & Infrastructure',
  'Garbage & Waste',
  'Water Supply',
  'Drainage & Sewage',
  'Street Lights',
  'Sanitation & Hygiene',
  'Parks & Recreation',
  'Electricity',
  'Public Safety',
  'Other'
];

const ManageComplaints = () => {
  const { addToast } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');
  const [priority, setPriority] = useState('All');
  const [search, setSearch] = useState('');
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (status !== 'All') params.status = status;
      if (category !== 'All') params.category = category;
      if (priority !== 'All') params.priority = priority;
      if (search) params.search = search;
      
      const res = await api.get('/complaints', { params });
      setComplaints(res.data.data);
      setTotalPages(res.data.pages);
    } catch (error) {
      addToast('Failed to load complaints', 'error');
    } finally {
      setLoading(false);
    }
  }, [status, category, priority, search, page, addToast]);

  useEffect(() => {
    const delayFn = setTimeout(() => fetchComplaints(), 400);
    return () => clearTimeout(delayFn);
  }, [fetchComplaints]);

  const handleExportCSV = async () => {
    try {
      const res = await api.get('/complaints/export/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CivicPulse_Complaints_${new Date().toISOString().slice(0,10)}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      addToast('CSV Export downloaded successfully', 'success');
    } catch (error) {
      addToast('Failed to export CSV data', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">Complaint Registry</h2>
          <p className="text-sm text-slate-400 mt-1">Manage, filter, and prioritize all reported civic issues.</p>
        </div>
        
        <button onClick={handleExportCSV} className="btn-secondary gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Advanced Filters */}
      <div className="glass-panel p-5 rounded-2xl space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by ID, title, or address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-9"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:w-3/5">
            <div className="relative">
              <Filter className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field pl-9">
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="relative">
              <Filter className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="input-field pl-9">
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="relative">
              <Filter className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field pl-9 truncate">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table */}
      {loading ? (
        <Spinner text="Loading registry data..." />
      ) : complaints.length === 0 ? (
        <EmptyState title="No complaints found" description="Adjust your search or filter criteria." />
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full custom-table">
              <thead>
                <tr>
                  <th>ID / Date</th>
                  <th>Issue Details</th>
                  <th>Location</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c._id}>
                    <td>
                      <div className="font-mono text-xs text-indigo-400 font-semibold mb-1">{c.complaintId}</div>
                      <div className="text-[10px] text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(c.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <div className="font-medium text-slate-200 line-clamp-1 max-w-[200px] mb-1">{c.title}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-500">{c.category}</div>
                    </td>
                    <td>
                      <div className="text-xs text-slate-300 truncate max-w-[150px]">{c.location.address}</div>
                    </td>
                    <td><PriorityBadge priority={c.priority} size="sm" /></td>
                    <td><StatusBadge status={c.status} size="sm" /></td>
                    <td className="text-right">
                      <Link
                        to={`/admin/complaints/${c._id}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 inline-flex transition-colors"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between">
              <span className="text-xs text-slate-500">Page {page} of {totalPages}</span>
              <div className="flex gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                  className="btn-secondary py-1 px-3 text-xs"
                >
                  Previous
                </button>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                  className="btn-secondary py-1 px-3 text-xs"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageComplaints;
