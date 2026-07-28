import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import { FilePlus, MapPin, Type, FileText, Image as ImageIcon, X } from 'lucide-react';

const CATEGORIES = [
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

const SubmitComplaint = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    priority: 'Medium',
    description: '',
    address: '',
    area: '',
    city: 'Metropolis',
    pincode: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        addToast('Image size should be less than 5MB', 'warning');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.address || !formData.description) {
      addToast('Please fill all required fields', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => submitData.append(key, formData[key]));
      if (imageFile) submitData.append('image', imageFile);

      // Need to configure axios correctly for multipart/form-data
      await api.post('/complaints', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      addToast('Complaint submitted successfully!', 'success');
      navigate('/citizen/my-complaints');
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to submit complaint', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <FilePlus className="w-6 h-6 text-indigo-400" />
          Submit a New Complaint
        </h2>
        <p className="text-sm text-slate-400 mt-1">Please provide accurate details to help municipal authorities process the issue swiftly.</p>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider border-b border-slate-800 pb-2">Issue Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Issue Title *</label>
                <div className="relative">
                  <Type className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Brief description of the issue"
                    className="input-field pl-9"
                    maxLength={100}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Category *</label>
                <select
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="" disabled>Select Category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Urgency Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="Low">Low - Minor issue, no immediate risk</option>
                  <option value="Medium">Medium - Standard municipal issue</option>
                  <option value="High">High - Safety hazard or critical disruption</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Detailed Description *</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Provide detailed context..."
                  className="input-field pl-9 py-3 min-h-[120px] resize-y"
                  maxLength={1000}
                />
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider border-b border-slate-800 pb-2">Location Data</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-300 mb-1">Specific Address / Landmark *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="E.g., 5th Avenue crossing near Central Park"
                    className="input-field pl-9"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Area / Locality</label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="Sector 4"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  readOnly
                  className="input-field bg-slate-900/50 cursor-not-allowed text-slate-500"
                />
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider border-b border-slate-800 pb-2">Photographic Evidence</h3>
            
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" /> Upload Image (Optional, max 5MB)
                </label>
                <input
                  type="file"
                  accept="image/jpeg, image/png, image/webp"
                  onChange={handleImageChange}
                  ref={fileInputRef}
                  className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-indigo-500/10 file:text-indigo-400 hover:file:bg-indigo-500/20 cursor-pointer"
                />
                <p className="text-[10px] text-slate-500 mt-1">Accepted formats: JPG, PNG, WEBP.</p>
              </div>
              
              {imagePreview && (
                <div className="relative shrink-0 w-32 h-32 rounded-lg border border-slate-700 overflow-hidden bg-slate-900">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-1 right-1 p-1 bg-slate-900/80 rounded hover:bg-rose-500 hover:text-white text-slate-300 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/citizen/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary min-w-[160px]"
            >
              {submitting ? 'Submitting...' : 'Submit Complaint'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitComplaint;
