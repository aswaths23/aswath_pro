import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Dashboard.css';

const CATEGORIES = [
  '',
  'Web Development',
  'UI/UX Design',
  'Mobile Apps',
  'Data & Analytics',
  'Content Writing',
  'Digital Marketing',
];

export default function BrowseProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minBudget, setMinBudget] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category) params.category = category;
      if (minBudget) params.minBudget = minBudget;

      const { data } = await api.get('/projects', { params });
      setProjects(data.projects);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Browse Projects</h1>
          <p>Find open projects that match your skills and submit a proposal.</p>
        </div>
      </div>

      <form
        onSubmit={fetchProjects}
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          alignItems: 'end',
        }}
      >
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.filter(Boolean).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="minBudget">Min Budget ($)</label>
          <input
            id="minBudget"
            type="number"
            min="0"
            placeholder="0"
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Filter
        </button>
      </form>

      {loading && <p>Loading projects...</p>}
      {error && <div className="form-error">{error}</div>}

      {!loading && !error && projects.length === 0 && (
        <div className="card">
          <p style={{ color: 'var(--text-muted)' }}>
            No open projects match your filters.
          </p>
        </div>
      )}

      <div className="project-list">
        {projects.map((project) => (
          <div key={project._id} className="card project-item">
            <div style={{ flex: 1 }}>
              <h3>{project.title}</h3>
              <div className="project-meta">
                <span>{project.category}</span>
                <span>Budget: ${project.budget}</span>
                <span>Client: {project.client?.name || 'Client'}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {project.description.slice(0, 180)}
                {project.description.length > 180 ? '...' : ''}
              </p>
              {project.skillsRequired?.length > 0 && (
                <div className="skill-tags">
                  {project.skillsRequired.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <Link to={`/projects/${project._id}`} className="btn btn-primary">
              View &amp; Apply
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
