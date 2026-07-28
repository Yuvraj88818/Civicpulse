const Complaint = require('../models/Complaint');

// Helper to generate custom complaint ID e.g. CP-2026-089
const generateCustomId = async () => {
  const year = new Date().getFullYear();
  const count = await Complaint.countDocuments();
  const nextNum = (count + 1).toString().padStart(4, '0');
  return `CP-${year}-${nextNum}`;
};

// @desc    Submit a new complaint
// @route   POST /api/complaints
// @access  Private (Citizen)
const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category, priority, address, area, city, pincode } = req.body;

    if (!title || !description || !category || !address) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, description, category, and location address'
      });
    }

    const complaintId = await generateCustomId();
    let imageUrl = '';

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const newComplaint = await Complaint.create({
      complaintId,
      title,
      description,
      category,
      priority: priority || 'Medium',
      status: 'Pending',
      location: {
        address,
        area: area || '',
        city: city || 'Metropolis',
        pincode: pincode || ''
      },
      image: imageUrl,
      userId: req.user._id,
      timeline: [
        {
          status: 'Pending',
          note: 'Complaint registered successfully by citizen',
          updatedBy: req.user.name,
          timestamp: new Date()
        }
      ]
    });

    const populatedComplaint = await Complaint.findById(newComplaint._id).populate('userId', 'name email phone');

    res.status(201).json({
      success: true,
      data: populatedComplaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all complaints with pagination, filtering & search
// @route   GET /api/complaints
// @access  Private
const getComplaints = async (req, res, next) => {
  try {
    const { status, category, priority, search, page = 1, limit = 10, startDate, endDate } = req.query;

    // Build query
    let query = {};

    // Citizens only see their own complaints; Admins see all
    if (req.user.role !== 'admin') {
      query.userId = req.user._id;
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (priority && priority !== 'All') {
      query.priority = priority;
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { complaintId: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const total = await Complaint.countDocuments(query);
    const complaints = await Complaint.find(query)
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.json({
      success: true,
      count: complaints.length,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: complaints
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
const getComplaintById = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('userId', 'name email phone address');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Check authorization: citizen can only view their own
    if (req.user.role !== 'admin' && complaint.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this complaint' });
    }

    res.json({
      success: true,
      data: complaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint (Citizen before processing or Admin)
// @route   PUT /api/complaints/:id
// @access  Private
const updateComplaint = async (req, res, next) => {
  try {
    let complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Check permission
    if (req.user.role !== 'admin' && complaint.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this complaint' });
    }

    // Citizens can only edit while Pending
    if (req.user.role !== 'admin' && complaint.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: 'Cannot edit complaint after processing has begun'
      });
    }

    const { title, description, category, priority, address, area, city, pincode } = req.body;

    if (title) complaint.title = title;
    if (description) complaint.description = description;
    if (category) complaint.category = category;
    if (priority) complaint.priority = priority;
    if (address) complaint.location.address = address;
    if (area !== undefined) complaint.location.area = area;
    if (city !== undefined) complaint.location.city = city;
    if (pincode !== undefined) complaint.location.pincode = pincode;

    if (req.file) {
      complaint.image = `/uploads/${req.file.filename}`;
    }

    const updatedComplaint = await complaint.save();
    const populated = await Complaint.findById(updatedComplaint._id).populate('userId', 'name email phone');

    res.json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private
const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    // Authorization check
    if (req.user.role !== 'admin' && complaint.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this complaint' });
    }

    // Citizens can only delete if Pending
    if (req.user.role !== 'admin' && complaint.status !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete complaint after processing has begun'
      });
    }

    await complaint.deleteOne();

    res.json({
      success: true,
      message: 'Complaint removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint status (Admin only)
// @route   PATCH /api/complaints/:id/status
// @access  Private (Admin)
const updateStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    if (!['Pending', 'In Progress', 'Resolved', 'Rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    complaint.status = status;
    if (note) {
      complaint.adminNotes = note;
    }

    // Add entry to timeline
    complaint.timeline.push({
      status,
      note: note || `Status updated to ${status} by Municipal Admin`,
      updatedBy: req.user.name,
      timestamp: new Date()
    });

    await complaint.save();
    const populated = await Complaint.findById(complaint._id).populate('userId', 'name email phone');

    res.json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint priority (Admin only)
// @route   PATCH /api/complaints/:id/priority
// @access  Private (Admin)
const updatePriority = async (req, res, next) => {
  try {
    const { priority } = req.body;

    if (!['Low', 'Medium', 'High'].includes(priority)) {
      return res.status(400).json({ success: false, message: 'Invalid priority level' });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    complaint.priority = priority;
    await complaint.save();
    const populated = await Complaint.findById(complaint._id).populate('userId', 'name email phone');

    res.json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Export complaints to CSV format
// @route   GET /api/complaints/export/csv
// @access  Private (Admin)
const exportComplaintsCSV = async (req, res, next) => {
  try {
    const complaints = await Complaint.find().populate('userId', 'name email').sort({ createdAt: -1 });

    const fields = [
      'Complaint ID',
      'Title',
      'Category',
      'Priority',
      'Status',
      'Submitted By',
      'Email',
      'Address',
      'Created Date'
    ];

    const csvRows = [];
    csvRows.push(fields.join(','));

    for (const c of complaints) {
      const row = [
        `"${c.complaintId}"`,
        `"${c.title.replace(/"/g, '""')}"`,
        `"${c.category}"`,
        `"${c.priority}"`,
        `"${c.status}"`,
        `"${c.userId ? c.userId.name : 'N/A'}"`,
        `"${c.userId ? c.userId.email : 'N/A'}"`,
        `"${c.location && c.location.address ? c.location.address.replace(/"/g, '""') : 'N/A'}"`,
        `"${new Date(c.createdAt).toLocaleDateString()}"`
      ];
      csvRows.push(row.join(','));
    }

    const csvData = csvRows.join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=CivicPulse_Complaints_Report_${Date.now()}.csv`);
    return res.status(200).send(csvData);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  updateStatus,
  updatePriority,
  exportComplaintsCSV
};
