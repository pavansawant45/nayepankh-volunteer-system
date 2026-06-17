import { useState, useEffect } from 'react';
import api from '../api/axios';
import { generateCertificate } from '../utils/certificate';

const statusBadgeClass = {
  Pending: 'badge-pending',
  Approved: 'badge-approved',
  Rejected: 'badge-rejected',
};

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/volunteers/me');
      setProfile(res.data);
      setForm({
        name: res.data.name,
        phone: res.data.phone,
        city: res.data.city,
        interestArea: res.data.interestArea,
        availability: res.data.availability,
      });
    } catch (err) {
      setError('Failed to load profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await api.put('/volunteers/me', form);
      setProfile(res.data);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!profile) return <div className="container"><p>Could not load profile.</p></div>;

  const statusMessages = {
    Pending: {
      title: 'Your application is under review ⏳',
      text: "Our team is reviewing your registration. We'll update your status here once a decision is made — usually within a few days.",
    },
    Approved: {
      title: "You're approved! 🎉",
      text: "Welcome aboard! Keep an eye on this dashboard and NayePankh's communication channels for onboarding details, tasks, and upcoming activities.",
    },
    Rejected: {
      title: 'Application not approved this time',
      text: "Thanks for your interest in NayePankh Foundation. Unfortunately your application wasn't approved for this cycle, but you're welcome to apply again for future opportunities.",
    },
  };

  const announcements = [
    {
      title: 'Welcome to the Volunteer Portal',
      date: 'New',
      text: 'You can update your profile details anytime from this dashboard. Make sure your phone number and city are accurate.',
    },
    {
      title: 'Stay Connected',
      date: 'Reminder',
      text: 'Keep notifications turned on for NayePankh\u2019s WhatsApp channel for updates on onboarding, activities, and certificates.',
    },
    {
      title: 'Explore Opportunities',
      date: 'Tip',
      text: 'Approved volunteers may get access to future leadership roles and recommendation letters based on performance.',
    },
  ];

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <div>
          <h2 style={{ marginBottom: 4 }}>Welcome, {profile.name} 👋</h2>
          <p className="text-muted">Your volunteer profile and status</p>
        </div>
        <span className={`badge ${statusBadgeClass[profile.status]}`}>{profile.status}</span>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>{statusMessages[profile.status].title}</h3>
        <p className="text-muted" style={{ marginBottom: profile.status === 'Approved' ? 16 : 0 }}>
          {statusMessages[profile.status].text}
        </p>
        {profile.status === 'Approved' && (
          <button className="btn btn-primary" onClick={() => generateCertificate(profile)}>
            🎓 Download Certificate
          </button>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '1.1rem' }}>{profile.interestArea}</div>
          <div className="stat-label">Area of Interest</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '1.1rem' }}>{profile.availability}</div>
          <div className="stat-label">Availability</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '1.1rem' }}>{profile.city}</div>
          <div className="stat-label">City</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{ fontSize: '1.1rem' }}>
            {new Date(profile.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
          <div className="stat-label">Member Since</div>
        </div>
      </div>

      <h3 className="section-title">Announcements & Updates</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
        {announcements.map((a, i) => (
          <div className="card" key={i}>
            <div className="flex-between" style={{ marginBottom: 8 }}>
              <strong>{a.title}</strong>
              <span className="badge badge-pending">{a.date}</span>
            </div>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>{a.text}</p>
          </div>
        ))}
      </div>

      <h3 className="section-title">Update Your Details</h3>
      <div className="card" style={{ maxWidth: 520 }}>
        <form onSubmit={handleSave}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="interestArea">Area of Interest</label>
              <select id="interestArea" name="interestArea" value={form.interestArea} onChange={handleChange}>
                <option>Education</option>
                <option>Fundraising</option>
                <option>Social Outreach</option>
                <option>Tech & Web</option>
                <option>Content & Social Media</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="availability">Availability</label>
              <select id="availability" name="availability" value={form.availability} onChange={handleChange}>
                <option>Weekdays</option>
                <option>Weekends</option>
                <option>Flexible</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Email (cannot be changed)</label>
            <input value={profile.email} disabled />
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
