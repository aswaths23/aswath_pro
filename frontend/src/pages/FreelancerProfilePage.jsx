import { useEffect, useState } from 'react';
import api from '../api/axios';
import './Dashboard.css';

export default function FreelancerProfilePage() {
  const [form, setForm] = useState({
    title: '',
    skills: '',
    hourlyRate: '',
    experience: '',
    portfolioLinks: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/profiles/me')
      .then((res) => {
        const p = res.data.profile;
        setForm({
          title: p.title || '',
          skills: (p.skills || []).join(', '),
          hourlyRate: p.hourlyRate || '',
          experience: p.experience || '',
          portfolioLinks: (p.portfolioLinks || []).join(', '),
        });
      })
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load profile')
      )
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');
    try {
      await api.put('/profiles/me', {
        title: form.title.trim(),
        skills: form.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        hourlyRate: form.hourlyRate ? Number(form.hourlyRate) : 0,
        experience: form.experience.trim(),
        portfolioLinks: form.portfolioLinks
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container dashboard-page">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container dashboard-page">
      <div className="card form-card">
        <h1 style={{ marginBottom: '0.35rem' }}>Freelancer Profile</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Showcase your skills and experience to clients.
        </p>

        {error && <div className="form-error">{error}</div>}
        {message && (
          <div
            style={{
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-dark)',
              padding: '0.75rem 0.9rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              fontSize: '0.9rem',
            }}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Professional Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g., Full-Stack MERN Developer"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="hourlyRate">Hourly Rate (USD)</label>
            <input
              id="hourlyRate"
              name="hourlyRate"
              type="number"
              min="0"
              placeholder="45"
              value={form.hourlyRate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Skills (comma-separated)</label>
            <input
              id="skills"
              name="skills"
              type="text"
              placeholder="React, Node.js, MongoDB, CSS"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Experience Summary</label>
            <textarea
              id="experience"
              name="experience"
              rows="4"
              placeholder="Describe your background and key projects..."
              value={form.experience}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="portfolioLinks">
              Portfolio Links (comma-separated URLs)
            </label>
            <input
              id="portfolioLinks"
              name="portfolioLinks"
              type="text"
              placeholder="https://github.com/username, https://portfolio.dev"
              value={form.portfolioLinks}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}
