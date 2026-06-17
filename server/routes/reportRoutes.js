const express = require('express');
const Volunteer = require('../models/Volunteer');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// Helper: convert array of objects to CSV string
const convertToCSV = (data) => {
  if (!data.length) return '';

  const headers = Object.keys(data[0]);
  const rows = data.map((row) =>
    headers
      .map((field) => {
        const value = row[field] === null || row[field] === undefined ? '' : row[field];
        const escaped = String(value).replace(/"/g, '""');
        return `"${escaped}"`;
      })
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
};

// @route   GET /api/reports/volunteers/csv
// @desc    Download all volunteers as CSV (admin only)
router.get('/volunteers/csv', protect, adminOnly, async (req, res) => {
  try {
    const volunteers = await Volunteer.find().select('-password').lean();

    const formatted = volunteers.map((v) => ({
      Name: v.name,
      Email: v.email,
      Phone: v.phone,
      City: v.city,
      InterestArea: v.interestArea,
      Availability: v.availability,
      Status: v.status,
      JoinedOn: new Date(v.createdAt).toLocaleDateString(),
    }));

    const csv = convertToCSV(formatted);

    res.header('Content-Type', 'text/csv');
    res.attachment('volunteers_report.csv');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
