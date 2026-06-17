const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const volunteerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    interestArea: {
      type: String,
      enum: ['Education', 'Fundraising', 'Social Outreach', 'Tech & Web', 'Content & Social Media', 'Other'],
      default: 'Other',
    },
    availability: {
      type: String,
      enum: ['Weekdays', 'Weekends', 'Flexible'],
      default: 'Flexible',
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    role: { type: String, default: 'volunteer' },
  },
  { timestamps: true }
);

// Hash password before saving
volunteerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
volunteerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Volunteer', volunteerSchema);
