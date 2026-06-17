import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const categoryColor = {
  Education: 'badge-approved',
  Fundraising: 'badge-pending',
  'Social Outreach': 'badge-approved',
  'Tech & Web': 'badge-pending',
  'Content & Social Media': 'badge-rejected',
  Other: 'badge-pending',
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const { user } = useAuth();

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

  const toggleRegister = async (event) => {
    setActionLoadingId(event._id);
    try {
      if (event.isRegistered) {
        await api.post(`/events/${event._id}/unregister`);
      } else {
        await api.post(`/events/${event._id}/register`);
      }
      fetchEvents();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed.');
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <div>
          <h2 style={{ marginBottom: 4 }}>Upcoming Events & Activities</h2>
          <p className="text-muted">Browse and register for volunteer activities</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading && <p>Loading events...</p>}
      {!loading && events.length === 0 && (
        <div className="card"><p className="text-muted" style={{ margin: 0 }}>No events scheduled yet. Check back soon!</p></div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
        {events.map((event) => (
          <div className="card" key={event._id} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex-between" style={{ marginBottom: 10 }}>
              <span className={`badge ${categoryColor[event.category] || 'badge-pending'}`}>{event.category}</span>
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <h3 style={{ margin: '0 0 8px' }}>{event.title}</h3>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: 12, flex: 1 }}>{event.description}</p>
            <p style={{ fontSize: '0.85rem', marginBottom: 16 }}>📍 {event.location}</p>
            <div className="flex-between">
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>{event.registeredCount} registered</span>
              {user?.role === 'volunteer' && (
                <button
                  className={event.isRegistered ? 'btn btn-outline btn-sm' : 'btn btn-primary btn-sm'}
                  onClick={() => toggleRegister(event)}
                  disabled={actionLoadingId === event._id}
                >
                  {actionLoadingId === event._id ? '...' : event.isRegistered ? 'Unregister' : 'Register'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
