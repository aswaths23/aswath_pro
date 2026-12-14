import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import './Dashboard.css';

const CATEGORIES = [
  'Web Development',
  'UI/UX Design',
  'Mobile Apps',
  'Data & Analytics',
  'Content Writing',
  'Digital Marketing',
];

export default function PostProjectPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0],
    budget: '',
    deadline: '',
    skills: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || !form.description.trim() || !form.budget) {
      setError('Title, budget, and description are required.');
      return;
    }

    setLoading(true);
    try {
      const skillsRequired = form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      await api.post('/projects', {
        title: form.title.trim(),
        category: form.category,
        budget: Number(form.budget),
        deadline: form.deadline || undefined,
        skillsRequired,
        description: form.description.trim(),
      });

      navigate('/client/manage-projects');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container dashboard-page">
      <div className="card form-card">
        <h1 style={{ marginBottom: '0.35rem' }}>Post a New Project</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Describe your project to start receiving proposals from freelancers.
        </p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Project Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g., Build a responsive SaaS landing page"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget (USD)</label>
            <input
              id="budget"
              name="budget"
              type="number"
              min="1"
              placeholder="500"
              value={form.budget}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="deadline">Deadline (optional)</label>
            <input
              id="deadline"
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">Required Skills (comma-separated)</label>
            <input
              id="skills"
              name="skills"
              type="text"
              placeholder="React, Node.js, MongoDB"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Project Description</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Outline deliverables, timeline, and expectations..."
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Posting...' : 'Publish Project'}
          </button>
        </form>
      </div>
    </div>
  );
}
