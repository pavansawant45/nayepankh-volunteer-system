import { useState, useEffect } from 'react';
import api from '../api/axios';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: 'Remote / Online',
    category: 'Other',
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/events');
      setEvents(res.data);
    } catch (err) {
      setError('Failed to load events.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/events', form);
      setSuccess('Event created successfully!');
      setForm({ title: '', description: '', date: '', location: 'Remote / Online', category: 'Other' });
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event.');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await api.delete(`/events/${id}`);
      fetchEvents();
    } catch (err) {
      setError('Failed to delete event.');
    }
  };

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <div>
          <h2 style={{ marginBottom: 4 }}>Manage Events</h2>
          <p className="text-muted">Create and manage volunteer events</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card" style={{ maxWidth: 560, marginBottom: 32 }}>
        <h3 style={{ marginTop: 0 }}>Create New Event</h3>
        <form onSubmit={handleCreate}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={3} value={form.description} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input id="location" name="location" value={form.location} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={handleChange}>
              <option>Education</option>
              <option>Fundraising</option>
              <option>Social Outreach</option>
              <option>Tech & Web</option>
              <option>Content & Social Media</option>
              <option>Other</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" disabled={creating}>
            {creating ? 'Creating...' : 'Create Event'}
          </button>
        </form>
      </div>

      <h3 className="section-title">All Events</h3>
      {loading && <p>Loading...</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
        {events.map((event) => (
          <div className="card" key={event._id} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex-between" style={{ marginBottom: 10 }}>
              <span className="badge badge-pending">{event.category}</span>
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <h3 style={{ margin: '0 0 8px' }}>{event.title}</h3>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: 12, flex: 1 }}>{event.description}</p>
            <div className="flex-between">
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>{event.registeredCount} registered</span>
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(event._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminEvents;
