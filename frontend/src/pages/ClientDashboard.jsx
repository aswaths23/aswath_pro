import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function ClientDashboard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/projects/my')
      .then((res) => setProjects(res.data.projects))
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load projects')
      )
      .finally(() => setLoading(false));
  }, []);

  const openCount = projects.filter((p) => p.status === 'open').length;
  const inProgressCount = projects.filter(
    (p) => p.status === 'in_progress'
  ).length;
  const completedCount = projects.filter(
    (p) => p.status === 'completed'
  ).length;

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Client Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
        <div className="project-actions">
          <Link to="/client/manage-projects" className="btn btn-outline">
            Manage Projects
          </Link>
          <Link to="/client/post-project" className="btn btn-primary">
            + Post a Project
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-value">{projects.length}</span>
          <span className="stat-label">Total Projects</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value">{openCount}</span>
          <span className="stat-label">Open Projects</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value">{inProgressCount}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value">{completedCount}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {loading && <p>Loading your projects...</p>}
      {error && <div className="form-error">{error}</div>}

      {!loading && !error && (
        <div className="project-list">
          {projects.length === 0 ? (
            <div className="card">
              <p style={{ color: 'var(--text-muted)' }}>
                You haven&apos;t posted any projects yet.
              </p>
            </div>
          ) : (
            projects.slice(0, 5).map((project) => (
              <div key={project._id} className="card project-item">
                <div>
                  <h3>{project.title}</h3>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>Budget: ${project.budget}</span>
                    <span className="badge">
                      {project.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/projects/${project._id}`}
                  className="btn btn-outline"
                >
                  View Details
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
