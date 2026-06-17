const express = require('express');
const Volunteer = require('../models/Volunteer');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/volunteers/me
// @desc    Get logged-in volunteer's own profile
router.get('/me', protect, async (req, res) => {
  if (req.userRole !== 'volunteer') {
    return res.status(403).json({ message: 'Volunteers only' });
  }
  res.json(req.user);
});

// @route   PUT /api/volunteers/me
// @desc    Update own profile
router.put('/me', protect, async (req, res) => {
  try {
    if (req.userRole !== 'volunteer') {
      return res.status(403).json({ message: 'Volunteers only' });
    }

    const updates = req.body;
    delete updates.password; // prevent password change here
    delete updates.status; // volunteers cannot change their own status
    delete updates.role;

    const volunteer = await Volunteer.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/volunteers
// @desc    Get all volunteers (admin only) - supports ?status= filter
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.interestArea) filter.interestArea = req.query.interestArea;

    const volunteers = await Volunteer.find(filter).select('-password').sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/volunteers/stats
// @desc    Get summary stats for admin dashboard
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const total = await Volunteer.countDocuments();
    const pending = await Volunteer.countDocuments({ status: 'Pending' });
    const approved = await Volunteer.countDocuments({ status: 'Approved' });
    const rejected = await Volunteer.countDocuments({ status: 'Rejected' });

    const byInterest = await Volunteer.aggregate([
      { $group: { _id: '$interestArea', count: { $sum: 1 } } },
    ]);

    res.json({ total, pending, approved, rejected, byInterest });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/volunteers/:id/status
// @desc    Update a volunteer's status (admin only)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const volunteer = await Volunteer.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select('-password');

    if (!volunteer) return res.status(404).json({ message: 'Volunteer not found' });

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/volunteers/:id
// @desc    Delete a volunteer (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const volunteer = await Volunteer.findByIdAndDelete(req.params.id);
    if (!volunteer) return res.status(404).json({ message: 'Volunteer not found' });
    res.json({ message: 'Volunteer removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
