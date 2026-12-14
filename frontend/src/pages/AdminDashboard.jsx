import { useEffect, useState } from 'react';
import api from '../api/axios';
import './Dashboard.css';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/admin/users'), api.get('/admin/projects')])
      .then(([usersRes, projectsRes]) => {
        setUsers(usersRes.data.users);
        setProjects(projectsRes.data.projects);
      })
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load admin data')
      )
      .finally(() => setLoading(false));
  }, []);

  const handleDeleteProject = async (id) => {
    try {
      await api.delete(`/admin/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete project');
    }
  };

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage platform users and projects.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-value">{users.length}</span>
          <span className="stat-label">Total Users</span>
        </div>
        <div className="card stat-card">
          <span className="stat-value">{projects.length}</span>
          <span className="stat-label">Total Projects</span>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <div className="form-error">{error}</div>}

      {!loading && !error && (
        <>
          <h2 style={{ marginBottom: '1rem' }}>Users</h2>
          <div className="project-list" style={{ marginBottom: '2rem' }}>
            {users.map((u) => (
              <div key={u._id} className="card project-item">
                <div>
                  <h3>{u.name}</h3>
                  <div className="project-meta">
                    <span>{u.email}</span>
                    <span className="badge">{u.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ marginBottom: '1rem' }}>All Projects</h2>
          <div className="project-list">
            {projects.map((p) => (
              <div key={p._id} className="card project-item">
                <div>
                  <h3>{p.title}</h3>
                  <div className="project-meta">
                    <span>Client: {p.client?.name || 'Unknown'}</span>
                    <span>Budget: ${p.budget}</span>
                    <span className="badge">{p.status.replace('_', ' ')}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => handleDeleteProject(p._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
