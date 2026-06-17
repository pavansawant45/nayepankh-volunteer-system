import { useState, useEffect } from 'react';
import api from '../api/axios';
import StatCharts from '../components/StatCharts';

const statusBadgeClass = {
  Pending: 'badge-pending',
  Approved: 'badge-approved',
  Rejected: 'badge-rejected',
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [volunteers, setVolunteers] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [interestFilter, setInterestFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchVolunteers();
  }, [statusFilter, interestFilter]);

  const fetchStats = async () => {
    try {
      const res = await api.get('/volunteers/stats');
      setStats(res.data);
    } catch (err) {
      setError('Failed to load stats.');
    }
  };

  const fetchVolunteers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (interestFilter) params.interestArea = interestFilter;

      const res = await api.get('/volunteers', { params });
      setVolunteers(res.data);
    } catch (err) {
      setError('Failed to load volunteers.');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/volunteers/${id}/status`, { status });
      fetchVolunteers();
      fetchStats();
    } catch (err) {
      setError('Failed to update status.');
    }
  };

  const deleteVolunteer = async (id) => {
    if (!window.confirm('Remove this volunteer record? This cannot be undone.')) return;
    try {
      await api.delete(`/volunteers/${id}`);
      fetchVolunteers();
      fetchStats();
    } catch (err) {
      setError('Failed to delete volunteer.');
    }
  };

  const downloadCSV = async () => {
    try {
      const res = await api.get('/reports/volunteers/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'volunteers_report.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError('Failed to download report.');
    }
  };

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <div>
          <h2 style={{ marginBottom: 4 }}>Admin Dashboard</h2>
          <p className="text-muted">Manage volunteer registrations</p>
        </div>
        <button className="btn btn-primary" onClick={downloadCSV}>📄 Export CSV Report</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Volunteers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.approved}</div>
            <div className="stat-label">Approved</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.rejected}</div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>
      )}

      {stats && (
        <StatCharts
          byInterest={stats.byInterest}
          statusCounts={{ pending: stats.pending, approved: stats.approved, rejected: stats.rejected }}
        />
      )}

      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
        <select value={interestFilter} onChange={(e) => setInterestFilter(e.target.value)}>
          <option value="">All Interest Areas</option>
          <option>Education</option>
          <option>Fundraising</option>
          <option>Social Outreach</option>
          <option>Tech & Web</option>
          <option>Content & Social Media</option>
          <option>Other</option>
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Interest</th>
              <th>Availability</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={8}>Loading...</td></tr>
            )}
            {!loading && volunteers.length === 0 && (
              <tr><td colSpan={8}>No volunteers found.</td></tr>
            )}
            {!loading && volunteers.map((v) => (
              <tr key={v._id}>
                <td>{v.name}</td>
                <td>{v.email}</td>
                <td>{v.phone}</td>
                <td>{v.city}</td>
                <td>{v.interestArea}</td>
                <td>{v.availability}</td>
                <td><span className={`badge ${statusBadgeClass[v.status]}`}>{v.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {v.status !== 'Approved' && (
                      <button className="btn btn-primary btn-sm" onClick={() => updateStatus(v._id, 'Approved')}>Approve</button>
                    )}
                    {v.status !== 'Rejected' && (
                      <button className="btn btn-outline btn-sm" onClick={() => updateStatus(v._id, 'Rejected')}>Reject</button>
                    )}
                    <button className="btn btn-danger btn-sm" onClick={() => deleteVolunteer(v._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
