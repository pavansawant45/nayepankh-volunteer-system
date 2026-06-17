const express = require('express');
const jwt = require('jsonwebtoken');
const Volunteer = require('../models/Volunteer');
const router = express.Router();

// Base system prompt with general NayePankh context
const BASE_PROMPT = `You are a friendly assistant for NayePankh Foundation, a UP Govt-registered (80G & 12A) NGO in India
working on education, youth empowerment, skill development, social outreach, fundraising, and community impact.
NayePankh Foundation has mentored over 30,000 interns/volunteers and runs remote/work-from-home internships
in areas like Fundraising, Social Outreach, Tech & Web Development, AI, Content & Social Media, and more.

You are embedded on this Volunteer Management System website. To volunteer, visitors should use the
"Become a Volunteer" / "Register" button on this site, which opens a registration form right here
(no external links needed). After registering, their application status (Pending/Approved/Rejected)
can be seen by logging into "My Dashboard" on this site. Upcoming volunteer activities can be browsed
and registered for on the "Events" page.

For NayePankh Foundation's main website and broader programs, visitors can check nayepankh.com.

Keep answers short, warm, and helpful (2-4 sentences). Never invent placeholder links, emails, or
contact details — only refer to the registration/login/events features available on this site, or
nayepankh.com for general info.`;

// Tries to identify the logged-in volunteer from the Authorization header, if present.
// Returns null if there's no token, it's invalid, or it belongs to an admin (chat personalization is volunteer-only).
const getVolunteerFromToken = async (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer')) return null;

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'volunteer') return null;

    const volunteer = await Volunteer.findById(decoded.id).select('-password');
    return volunteer || null;
  } catch (err) {
    return null; // invalid/expired token - treat as a guest, don't error out
  }
};

const buildSystemPrompt = (volunteer) => {
  if (!volunteer) return BASE_PROMPT;

  const personalNote = `

The visitor you're chatting with is currently logged in as a registered volunteer named ${volunteer.name}.
Their application status is "${volunteer.status}", their area of interest is "${volunteer.interestArea}",
and their availability is "${volunteer.availability}". Greet them by name where natural, and personalize
your answers using these details when relevant (e.g., if they ask about their status, tell them directly
rather than asking them to check elsewhere; if they ask about opportunities, lean toward their interest area).
Do not reveal this profile information unless it's relevant to what they asked.`;

  return BASE_PROMPT + personalNote;
};

// @route   POST /api/chat
// @desc    Send a message to the AI chatbot and get a reply
router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ message: 'AI service not configured' });
    }

    const volunteer = await getVolunteerFromToken(req);
    const systemPrompt = buildSystemPrompt(volunteer);

    // Build conversation: system prompt + prior turns + new message
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: message },
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages,
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Groq API error:', data);
      return res.status(500).json({ message: 'AI service error' });
    }

    const reply = data.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;