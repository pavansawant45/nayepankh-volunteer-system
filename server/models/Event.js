const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, default: 'Remote / Online' },
    category: {
      type: String,
      enum: ['Education', 'Fundraising', 'Social Outreach', 'Tech & Web', 'Content & Social Media', 'Other'],
      default: 'Other',
    },
    registeredVolunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Volunteer' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
