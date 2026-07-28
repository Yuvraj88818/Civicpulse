const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  updateStatus,
  updatePriority,
  exportComplaintsCSV
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// CSV Export (Admin only)
router.get('/export/csv', protect, authorize('admin'), exportComplaintsCSV);

// Main Complaint CRUD
router
  .route('/')
  .post(protect, upload.single('image'), createComplaint)
  .get(protect, getComplaints);

router
  .route('/:id')
  .get(protect, getComplaintById)
  .put(protect, upload.single('image'), updateComplaint)
  .delete(protect, deleteComplaint);

// Admin-specific Status & Priority updates
router.patch('/:id/status', protect, authorize('admin'), updateStatus);
router.patch('/:id/priority', protect, authorize('admin'), updatePriority);

module.exports = router;
