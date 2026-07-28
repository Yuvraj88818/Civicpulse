const Complaint = require('../models/Complaint');
const User = require('../models/User');

// @desc    Get dashboard metrics & chart analytics
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    let matchQuery = {};

    // Citizens only see their stats; Admin sees system-wide
    if (req.user.role !== 'admin') {
      matchQuery.userId = req.user._id;
    }

    const totalComplaints = await Complaint.countDocuments(matchQuery);
    const pendingCount = await Complaint.countDocuments({ ...matchQuery, status: 'Pending' });
    const inProgressCount = await Complaint.countDocuments({ ...matchQuery, status: 'In Progress' });
    const resolvedCount = await Complaint.countDocuments({ ...matchQuery, status: 'Resolved' });
    const rejectedCount = await Complaint.countDocuments({ ...matchQuery, status: 'Rejected' });

    let totalUsers = 0;
    if (req.user.role === 'admin') {
      totalUsers = await User.countDocuments();
    }

    // Category Breakdown
    const categoryAggregation = await Complaint.aggregate([
      { $match: matchQuery },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const categoryStats = categoryAggregation.map((item) => ({
      category: item._id,
      count: item.count
    }));

    // Status Breakdown
    const statusStats = [
      { name: 'Pending', value: pendingCount, color: '#F59E0B' },
      { name: 'In Progress', value: inProgressCount, color: '#3B82F6' },
      { name: 'Resolved', value: resolvedCount, color: '#10B981' },
      { name: 'Rejected', value: rejectedCount, color: '#EF4444' }
    ];

    // Monthly Trends (Last 6 Months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);

    const monthlyAggregation = await Complaint.aggregate([
      {
        $match: {
          ...matchQuery,
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] }
          }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyTrends = monthlyAggregation.map((item) => ({
      month: `${monthNames[item._id.month - 1]} ${item._id.year}`,
      complaints: item.count,
      resolved: item.resolved
    }));

    // Recent Complaints
    const recentComplaints = await Complaint.find(matchQuery)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      data: {
        summary: {
          totalComplaints,
          pending: pendingCount,
          inProgress: inProgressCount,
          resolved: resolvedCount,
          rejected: rejectedCount,
          totalUsers
        },
        categoryStats,
        statusStats,
        monthlyTrends,
        recentComplaints
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats
};
