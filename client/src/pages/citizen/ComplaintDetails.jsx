import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api, { getAssetUrl } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import Spinner from '../../components/common/Spinner';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import StatusTimeline from '../../components/common/StatusTimeline';
import { ArrowLeft, MapPin, Calendar, FileText, ImageIcon, Layers } from 'lucide-react';
import Modal from '../../components/common/Modal';

const ComplaintDetails = () => {
  const { id } = useParams();
  const { addToast } = useToast();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageModalOpen, setImageModalOpen] = useState(false);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await api.get(`/complaints/${id}`);
        setComplaint(res.data.data);
      } catch (error) {
        addToast(error.response?.data?.message || 'Failed to load details', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaint();
  }, [id, addToast]);

  if (loading) return <Spinner text="Loading details..." />;
  if (!complaint) return <div className="text-center py-10 text-slate-400">Complaint not found</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
        <Link to="/citizen/my-complaints" className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            Issue Details
            <span className="text-sm font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              {complaint.complaintId}
            </span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <StatusBadge status={complaint.status} size="lg" />
              <PriorityBadge priority={complaint.priority} size="lg" />
            </div>

            <h3 className="text-xl font-bold text-slate-100 mb-4">{complaint.title}</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <Layers className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">Category</div>
                  <div className="font-medium">{complaint.category}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300">
                <Calendar className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">Reported On</div>
                  <div className="font-medium">{new Date(complaint.createdAt).toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300 sm:col-span-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">Location Address</div>
                  <div className="font-medium leading-relaxed">
                    {complaint.location.address}
                    {complaint.location.area ? `, ${complaint.location.area}` : ''}
                    {complaint.location.city ? `, ${complaint.location.city}` : ''}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-6">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Description
              </div>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
                {complaint.description}
              </p>
            </div>
            
            {complaint.adminNotes && (
              <div className="border-t border-slate-800 pt-6 mt-6">
                <div className="text-xs text-indigo-400 uppercase tracking-wider font-semibold mb-3">
                  Official Municipal Response
                </div>
                <p className="text-sm text-slate-300 leading-relaxed bg-indigo-500/5 p-4 rounded-xl border border-indigo-500/20">
                  {complaint.adminNotes}
                </p>
              </div>
            )}
          </div>

          {/* Image Attachment (if exists) */}
          {complaint.image && (
            <div className="glass-panel p-6 rounded-2xl">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-4 h-4" /> Photographic Evidence
              </div>
              <div 
                className="relative h-64 w-full rounded-xl overflow-hidden border border-slate-700 cursor-pointer group"
                onClick={() => setImageModalOpen(true)}
              >
                <img 
                  src={getAssetUrl(complaint.image)} 
                  alt="Evidence" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700">Click to enlarge</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar: Status Timeline */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl sticky top-24">
            <h3 className="text-base font-semibold text-slate-100 mb-6 border-b border-slate-800 pb-3">Resolution Timeline</h3>
            <StatusTimeline timeline={complaint.timeline} />
          </div>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {complaint.image && (
        <Modal 
          isOpen={imageModalOpen} 
          onClose={() => setImageModalOpen(false)} 
          title="Photographic Evidence" 
          maxWidth="max-w-4xl"
        >
          <div className="flex justify-center">
            <img src={getAssetUrl(complaint.image)} alt="Evidence Full" className="max-w-full max-h-[70vh] rounded-lg object-contain" />
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ComplaintDetails;
