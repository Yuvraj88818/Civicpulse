import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { getAssetUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Spinner from '../../components/common/Spinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import StatusTimeline from '../../components/common/StatusTimeline';
import Modal from '../../components/common/Modal';
import { ArrowLeft, User, Phone, Mail, MapPin, Edit, Activity, Image as ImageIcon } from 'lucide-react';

const AdminComplaintDetails = () => {
  const { id } = useParams();
  const { addToast } = useToast();
  
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [updateData, setUpdateData] = useState({ status: '', note: '' });
  const [updating, setUpdating] = useState(false);
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const fetchComplaint = async () => {
    try {
      const res = await api.get(`/complaints/${id}`);
      setComplaint(res.data.data);
      setUpdateData({ status: res.data.data.status, note: '' });
    } catch (error) {
      addToast('Failed to load complaint details', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaint();
    // eslint-disable-next-line
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await api.patch(`/complaints/${id}/status`, updateData);
      addToast('Status updated successfully', 'success');
      setStatusModalOpen(false);
      fetchComplaint();
    } catch (error) {
      addToast('Failed to update status', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handlePriorityUpdate = async (newPriority) => {
    try {
      await api.patch(`/complaints/${id}/priority`, { priority: newPriority });
      addToast('Priority updated', 'success');
      fetchComplaint();
    } catch (error) {
      addToast('Failed to change priority', 'error');
    }
  };

  if (loading) return <Spinner text="Loading complaint data..." />;
  if (!complaint) return <div className="text-center py-10 text-slate-400">Complaint not found</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-4">
          <Link to="/admin/complaints" className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
              Issue Processing
              <span className="text-sm font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                {complaint.complaintId}
              </span>
            </h2>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
            <span className="text-xs text-slate-400 font-semibold uppercase">Set Priority:</span>
            <select 
              value={complaint.priority} 
              onChange={(e) => handlePriorityUpdate(e.target.value)}
              className="bg-transparent text-sm font-semibold text-slate-200 outline-none cursor-pointer"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <button 
            onClick={() => setStatusModalOpen(true)}
            className="btn-primary gap-2"
          >
            <Activity className="w-4 h-4" /> Update Status
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <StatusBadge status={complaint.status} size="lg" />
              <PriorityBadge priority={complaint.priority} size="lg" />
            </div>

            <h3 className="text-xl font-bold text-slate-100 mb-2">{complaint.title}</h3>
            <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-6">{complaint.category}</div>

            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 mb-6">
               <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{complaint.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
               <div>
                  <div className="text-xs text-slate-500 uppercase font-semibold mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Target Location
                  </div>
                  <div className="text-sm text-slate-300 leading-relaxed font-medium">
                    {complaint.location.address}<br />
                    {complaint.location.area && <>{complaint.location.area}<br /></>}
                    {complaint.location.city} {complaint.location.pincode}
                  </div>
               </div>

               <div>
                  <div className="text-xs text-slate-500 uppercase font-semibold mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Submitting Citizen
                  </div>
                  <div className="text-sm text-slate-300">
                    <div className="font-medium text-slate-200 mb-1">{complaint.userId?.name || 'Citizen'}</div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                      <Mail className="w-3 h-3" /> {complaint.userId?.email || 'N/A'}
                    </div>
                    {complaint.userId?.phone && (
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Phone className="w-3 h-3" /> {complaint.userId.phone}
                      </div>
                    )}
                  </div>
               </div>
            </div>
          </div>

          {complaint.image && (
            <div className="glass-panel p-6 rounded-2xl">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Uploaded Evidence
              </div>
              <div 
                className="relative h-[300px] w-full rounded-xl overflow-hidden border border-slate-700 cursor-pointer group bg-slate-950"
                onClick={() => setImageModalOpen(true)}
              >
                <img 
                  src={getAssetUrl(complaint.image)} 
                  alt="Evidence" 
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" 
                />
              </div>
            </div>
          )}
        </div>

        {/* Timeline Log */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-base font-semibold text-slate-100 mb-6 border-b border-slate-800 pb-3">Audit Timeline</h3>
            <StatusTimeline timeline={complaint.timeline} />
          </div>
        </div>
      </div>

      {/* Status Update Modal */}
      <Modal isOpen={statusModalOpen} onClose={() => setStatusModalOpen(false)} title="Update Action Status">
        <form onSubmit={handleStatusUpdate} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">New Status</label>
            <select
              required
              value={updateData.status}
              onChange={(e) => setUpdateData({ ...updateData, status: e.target.value })}
              className="input-field"
            >
              <option value="Pending">Pending Assignment</option>
              <option value="In Progress">In Progress (Dispatched)</option>
              <option value="Resolved">Resolved & Closed</option>
              <option value="Rejected">Rejected (Invalid/Duplicate)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Official Response / Admin Notes</label>
            <textarea
              required
              value={updateData.note}
              onChange={(e) => setUpdateData({ ...updateData, note: e.target.value })}
              placeholder="e.g., Engineering unit deployed to fix the issue."
              className="input-field min-h-[100px] resize-none"
            />
          </div>
          <div className="flex justify-end pt-4 border-t border-slate-800 gap-3">
            <button type="button" onClick={() => setStatusModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={updating} className="btn-primary min-w-[120px]">
              {updating ? 'Saving...' : 'Apply Status'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Image Modal */}
      {complaint.image && (
        <Modal isOpen={imageModalOpen} onClose={() => setImageModalOpen(false)} title="Evidence Details" maxWidth="max-w-4xl">
          <div className="flex justify-center bg-slate-950 rounded-lg p-2">
            <img src={getAssetUrl(complaint.image)} alt="Full view" className="max-w-full max-h-[75vh] object-contain rounded" />
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminComplaintDetails;
