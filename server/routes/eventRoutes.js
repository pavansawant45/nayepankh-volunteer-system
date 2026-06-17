const express = require('express');
const Event = require('../models/Event');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/events
// @desc    Get all upcoming events (public-ish, but requires login to view who's registered)
router.get('/', protect, async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });

    // Attach a flag for whether the current volunteer is registered
    const result = events.map((e) => ({
      _id: e._id,
      title: e.title,
      description: e.description,
      date: e.date,
      location: e.location,
      category: e.category,
      registeredCount: e.registeredVolunteers.length,
      isRegistered: req.userRole === 'volunteer'
        ? e.registeredVolunteers.some((id) => id.toString() === req.user._id.toString())
        : undefined,
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/events
// @desc    Create a new event (admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, description, date, location, category } = req.body;

    if (!title || !description || !date) {
      return res.status(400).json({ message: 'Title, description, and date are required' });
    }

    const event = await Event.create({ title, description, date, location, category });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/events/:id/register
// @desc    Register the logged-in volunteer for an event
router.post('/:id/register', protect, async (req, res) => {
  try {
    if (req.userRole !== 'volunteer') {
      return res.status(403).json({ message: 'Only volunteers can register for events' });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const alreadyRegistered = event.registeredVolunteers.some(
      (id) => id.toString() === req.user._id.toString()
    );
    if (alreadyRegistered) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    event.registeredVolunteers.push(req.user._id);
    await event.save();

    res.json({ message: 'Registered successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/events/:id/unregister
// @desc    Unregister the logged-in volunteer from an event
router.post('/:id/unregister', protect, async (req, res) => {
  try {
    if (req.userRole !== 'volunteer') {
      return res.status(403).json({ message: 'Only volunteers can unregister from events' });
    }

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    event.registeredVolunteers = event.registeredVolunteers.filter(
      (id) => id.toString() !== req.user._id.toString()
    );
    await event.save();

    res.json({ message: 'Unregistered successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
