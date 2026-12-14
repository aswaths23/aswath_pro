import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [proposal, setProposal] = useState({
    coverLetter: '',
    bidAmount: '',
    estimatedDays: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [submitErr, setSubmitErr] = useState('');

  const isOwner =
    user?.role === 'client' && project?.client?._id === user?._id;

  useEffect(() => {
    setLoading(true);
    api
      .get(`/projects/${id}`)
      .then((res) => {
        setProject(res.data.project);
        if (
          user?.role === 'client' &&
          res.data.project.client?._id === user?._id
        ) {
          return api
            .get(`/applications/project/${id}`)
            .then((appRes) => setApplications(appRes.data.applications));
        }
      })
      .catch((err) =>
        setError(err.response?.data?.message || 'Failed to load project')
      )
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleProposalSubmit = async (e) => {
    e.preventDefault();
    setSubmitErr('');
    setSubmitMsg('');
    setSubmitting(true);
    try {
      await api.post('/applications', {
        projectId: id,
        coverLetter: proposal.coverLetter.trim(),
        bidAmount: Number(proposal.bidAmount),
        estimatedDays: Number(proposal.estimatedDays),
      });
      setSubmitMsg('Proposal submitted successfully!');
      setProposal({ coverLetter: '', bidAmount: '', estimatedDays: '' });
    } catch (err) {
      setSubmitErr(err.response?.data?.message || 'Failed to submit proposal');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApplicationStatus = async (applicationId, status) => {
    try {
      await api.patch(`/applications/${applicationId}/status`, { status });
      setApplications((prev) =>
        prev.map((app) => {
          if (app._id === applicationId) return { ...app, status };
          if (status === 'accepted' && app.status === 'pending') {
            return { ...app, status: 'rejected' };
          }
          return app;
        })
      );
      if (status === 'accepted') {
        setProject((prev) => ({ ...prev, status: 'in_progress' }));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application');
    }
  };

  if (loading) {
    return (
      <div className="container dashboard-page">
        <p>Loading project details...</p>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="container dashboard-page">
        <div className="form-error">{error || 'Project not found'}</div>
      </div>
    );
  }

  return (
    <div className="container dashboard-page">
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="dashboard-header" style={{ marginBottom: '1rem' }}>
          <div>
            <h1>{project.title}</h1>
            <div className="project-meta">
              <span>{project.category}</span>
              <span>Budget: ${project.budget}</span>
              <span>Client: {project.client?.name}</span>
              <span className="badge">{project.status.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        <p style={{ whiteSpace: 'pre-line', marginBottom: '1rem' }}>
          {project.description}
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

      {user?.role === 'freelancer' && project.status === 'open' && (
        <div className="card form-card" style={{ margin: 0 }}>
          <h2 style={{ marginBottom: '1rem' }}>Submit a Proposal</h2>
          {submitErr && <div className="form-error">{submitErr}</div>}
          {submitMsg && (
            <div
              style={{
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary-dark)',
                padding: '0.75rem 0.9rem',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}
            >
              {submitMsg}
            </div>
          )}

          <form onSubmit={handleProposalSubmit}>
            <div className="form-group">
              <label htmlFor="bidAmount">Your Bid (USD)</label>
              <input
                id="bidAmount"
                type="number"
                min="1"
                value={proposal.bidAmount}
                onChange={(e) =>
                  setProposal((p) => ({ ...p, bidAmount: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="estimatedDays">Estimated Delivery (Days)</label>
              <input
                id="estimatedDays"
                type="number"
                min="1"
                value={proposal.estimatedDays}
                onChange={(e) =>
                  setProposal((p) => ({ ...p, estimatedDays: e.target.value }))
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="coverLetter">Cover Letter</label>
              <textarea
                id="coverLetter"
                rows="4"
                placeholder="Explain why you're the best fit for this project..."
                value={proposal.coverLetter}
                onChange={(e) =>
                  setProposal((p) => ({ ...p, coverLetter: e.target.value }))
                }
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Proposal'}
            </button>
          </form>
        </div>
      )}

      {isOwner && (
        <div>
          <h2 style={{ marginBottom: '1rem' }}>
            Proposals ({applications.length})
          </h2>
          {applications.length === 0 ? (
            <div className="card">
              <p style={{ color: 'var(--text-muted)' }}>
                No proposals received yet.
              </p>
            </div>
          ) : (
            <div className="project-list">
              {applications.map((app) => (
                <div key={app._id} className="card project-item">
                  <div style={{ flex: 1 }}>
                    <h3>{app.freelancer?.name}</h3>
                    <div className="project-meta">
                      <span>Bid: ${app.bidAmount}</span>
                      <span>Delivery: {app.estimatedDays} days</span>
                      <span className="badge">{app.status}</span>
                    </div>
                    <p style={{ color: 'var(--text-muted)' }}>
                      {app.coverLetter}
                    </p>
                  </div>
                  {app.status === 'pending' && (
                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() =>
                          handleApplicationStatus(app._id, 'accepted')
                        }
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() =>
                          handleApplicationStatus(app._id, 'rejected')
                        }
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
