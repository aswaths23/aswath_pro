import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Dashboard.css';

export default function ManageProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = () => {
    setLoading(true);
    api
      .get('/projects/my')
      .then((res) => setProjects(res.data.projects))
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load projects')
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleStatusChange = async (projectId, status) => {
    try {
      const { data } = await api.put(`/projects/${projectId}`, { status });
      setProjects((prev) =>
        prev.map((p) => (p._id === projectId ? data.project : p))
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (projectId) => {
    try {
      await api.delete(`/projects/${projectId}`);
      setProjects((prev) => prev.filter((p) => p._id !== projectId));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete project');
    }
  };

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Manage Projects</h1>
          <p>Update project statuses, review applicants, or remove listings.</p>
        </div>
        <Link to="/client/post-project" className="btn btn-primary">
          + Post a Project
        </Link>
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <div className="form-error">{error}</div>}

      {!loading && projects.length === 0 && (
        <div className="card">
          <p style={{ color: 'var(--text-muted)' }}>No projects found.</p>
        </div>
      )}

      <div className="project-list">
        {projects.map((project) => (
          <div key={project._id} className="card project-item">
            <div>
              <h3>{project.title}</h3>
              <div className="project-meta">
                <span>{project.category}</span>
                <span>Budget: ${project.budget}</span>
                <span>
                  Posted: {new Date(project.createdAt).toLocaleDateString()}
                </span>
              </div>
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

            <div className="project-actions">
              <select
                value={project.status}
                onChange={(e) =>
                  handleStatusChange(project._id, e.target.value)
                }
                aria-label="Project status"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <Link
                to={`/projects/${project._id}`}
                className="btn btn-outline"
              >
                Details
              </Link>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleDelete(project._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
