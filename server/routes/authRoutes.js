const express = require('express');
const jwt = require('jsonwebtoken');
const Volunteer = require('../models/Volunteer');
const Admin = require('../models/Admin');

const router = express.Router();

// Generate JWT token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// @route   POST /api/auth/register
// @desc    Register a new volunteer
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, city, interestArea, availability } = req.body;

    if (!name || !email || !password || !phone || !city) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const existingVolunteer = await Volunteer.findOne({ email });
    if (existingVolunteer) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const volunteer = await Volunteer.create({
      name,
      email,
      password,
      phone,
      city,
      interestArea,
      availability,
    });

    res.status(201).json({
      _id: volunteer._id,
      name: volunteer.name,
      email: volunteer.email,
      role: volunteer.role,
      token: generateToken(volunteer._id, 'volunteer'),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Login volunteer
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const volunteer = await Volunteer.findOne({ email });
    if (!volunteer || !(await volunteer.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id: volunteer._id,
      name: volunteer.name,
      email: volunteer.email,
      role: volunteer.role,
      status: volunteer.status,
      token: generateToken(volunteer._id, 'volunteer'),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/auth/admin/login
// @desc    Login admin
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token: generateToken(admin._id, 'admin'),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/auth/admin/seed
// @desc    One-time route to create the first admin account (remove after use)
router.post('/admin/seed', async (req, res) => {
  try {
    const existing = await Admin.findOne({ email: req.body.email });
    if (existing) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const admin = await Admin.create({
      name: req.body.name || 'Admin',
      email: req.body.email,
      password: req.body.password,
    });

    res.status(201).json({ message: 'Admin created', email: admin.email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
