import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ClientDashboard from './pages/ClientDashboard';
import PostProjectPage from './pages/PostProjectPage';
import ManageProjectsPage from './pages/ManageProjectsPage';
import BrowseProjectsPage from './pages/BrowseProjectsPage';
import FreelancerDashboard from './pages/FreelancerDashboard';
import FreelancerProfilePage from './pages/FreelancerProfilePage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import AdminDashboard from './pages/AdminDashboard';

function ComingSoon({ title }) {
  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      <div className="card">
        <h1>{title}</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          This page will be implemented in an upcoming phase.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/projects" element={<BrowseProjectsPage />} />
              <Route
                path="/freelancer/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['freelancer']}>
                    <FreelancerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/freelancer/profile"
                element={
                  <ProtectedRoute allowedRoles={['freelancer']}>
                    <FreelancerProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/freelancer/applications"
                element={
                  <ProtectedRoute allowedRoles={['freelancer']}>
                    <MyApplicationsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/client/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['client']}>
                    <ClientDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/client/post-project"
                element={
                  <ProtectedRoute allowedRoles={['client']}>
                    <PostProjectPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/client/manage-projects"
                element={
                  <ProtectedRoute allowedRoles={['client']}>
                    <ManageProjectsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/projects/:id" element={<ProjectDetailsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
