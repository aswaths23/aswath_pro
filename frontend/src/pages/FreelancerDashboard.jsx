import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

export default function FreelancerDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/profiles/me')
      .then((res) => setProfile(res.data.profile))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Freelancer Dashboard</h1>
          <p>Welcome back, {user?.name}</p>
        </div>
        <div className="project-actions">
          <Link to="/freelancer/profile" className="btn btn-outline">
            Edit Profile
          </Link>
          <Link to="/freelancer/applications" className="btn btn-outline">
            My Applications
          </Link>
          <Link to="/projects" className="btn btn-primary">
            Browse Projects
          </Link>
        </div>
      </div>

      {loading ? (
        <p>Loading your profile...</p>
      ) : (
        <div className="card">
          <h2 style={{ marginBottom: '0.5rem' }}>
            {profile?.title || 'Complete your freelancer profile'}
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            {profile?.experience ||
              'Add your skills, hourly rate, and portfolio links so clients can learn about your work.'}
          </p>
          {profile?.hourlyRate > 0 && (
            <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
              Hourly Rate: ${profile.hourlyRate}/hr
            </p>
          )}
          {profile?.skills?.length > 0 && (
            <div className="skill-tags">
              {profile.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
