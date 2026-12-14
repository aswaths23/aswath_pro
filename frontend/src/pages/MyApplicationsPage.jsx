import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import './Dashboard.css';

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/applications/my')
      .then((res) => setApplications(res.data.applications))
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load applications')
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>My Applications</h1>
          <p>Track the status of your submitted proposals.</p>
        </div>
        <Link to="/projects" className="btn btn-primary">
          Browse Projects
        </Link>
      </div>

      {loading && <p>Loading applications...</p>}
      {error && <div className="form-error">{error}</div>}

      {!loading && !error && applications.length === 0 && (
        <div className="card">
          <p style={{ color: 'var(--text-muted)' }}>
            You haven&apos;t submitted any proposals yet.
          </p>
        </div>
      )}

      <div className="project-list">
        {applications.map((app) => (
          <div key={app._id} className="card project-item">
            <div>
              <h3>{app.project?.title || 'Project'}</h3>
              <div className="project-meta">
                <span>Your Bid: ${app.bidAmount}</span>
                <span>Delivery: {app.estimatedDays} days</span>
                <span className="badge">{app.status}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {app.coverLetter}
              </p>
            </div>
            {app.project?._id && (
              <Link
                to={`/projects/${app.project._id}`}
                className="btn btn-outline"
              >
                View Project
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
