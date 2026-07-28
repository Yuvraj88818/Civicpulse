const mongoose = require('mongoose');

const timelineSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
      required: true
    },
    note: {
      type: String,
      default: ''
    },
    updatedBy: {
      type: String,
      default: 'System'
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please add a complaint title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a detailed description']
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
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
      ]
    },
    location: {
      address: { type: String, required: true },
      area: { type: String, default: '' },
      city: { type: String, default: 'Metropolis' },
      pincode: { type: String, default: '' }
    },
    image: {
      type: String,
      default: ''
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium'
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending'
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    adminNotes: {
      type: String,
      default: ''
    },
    timeline: [timelineSchema]
  },
  {
    timestamps: true
  }
);

// Indexes for fast searching & filtering
complaintSchema.index({ status: 1, category: 1, priority: 1 });
complaintSchema.index({ title: 'text', description: 'text', 'location.address': 'text' });

module.exports = mongoose.model('Complaint', complaintSchema);
