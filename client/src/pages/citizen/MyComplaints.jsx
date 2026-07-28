import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import ComplaintCard from '../../components/common/ComplaintCard';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyComplaints = () => {
  const { addToast } = useToast();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [complaintToDelete, setComplaintToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filterStatus !== 'All') params.status = filterStatus;
      if (searchQuery) params.search = searchQuery;
      
      const res = await api.get('/complaints', { params });
      setComplaints(res.data.data);
    } catch (error) {
      addToast('Failed to load complaints', 'error');
    } finally {
      setLoading(false);
    }
  }, [filterStatus, searchQuery, addToast]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchComplaints();
    }, 400); // debounce search
    return () => clearTimeout(delayDebounceFn);
  }, [fetchComplaints]);

  const handleDeleteClick = (complaint) => {
    setComplaintToDelete(complaint);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!complaintToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/complaints/${complaintToDelete._id}`);
      addToast('Complaint deleted successfully', 'success');
      setDeleteModalOpen(false);
      fetchComplaints();
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to delete complaint', 'error');
    } finally {
      setDeleting(false);
      setComplaintToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">My Complaints</h2>
          <p className="text-sm text-slate-400 mt-1">Track the status of your reported municipal issues.</p>
        </div>
        
        <Link to="/citizen/submit-complaint" className="btn-primary">
          Submit New Issue
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search ID, title or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-48">
            <Filter className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field pl-9 appearance-none"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <button
            onClick={fetchComplaints}
            className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Complaints Grid */}
      {loading ? (
        <Spinner text="Loading complaints..." />
      ) : complaints.length === 0 ? (
        <EmptyState 
          title="No complaints found"
          description={searchQuery || filterStatus !== 'All' ? "Try adjusting your filters or search terms." : "You haven't submitted any complaints yet."}
          actionButton={
            !searchQuery && filterStatus === 'All' ? (
              <Link to="/citizen/submit-complaint" className="btn-primary mt-2">
                Submit Your First Issue
              </Link>
            ) : null
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {complaints.map(complaint => (
            <ComplaintCard 
              key={complaint._id} 
              complaint={complaint} 
              onDelete={handleDeleteClick} 
              isAdmin={false}
            />
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
        title="Delete Complaint"
        message={`Are you sure you want to delete complaint ${complaintToDelete?.complaintId}? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
};

export default MyComplaints;
