import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>WorkBridge</strong>
          <p>Connecting talented freelancers with ambitious clients.</p>
        </div>
        <div className="footer-links">
          <Link to="/projects">Browse Projects</Link>
          <Link to="/about">About Us</Link>
          <Link to="/register">Get Started</Link>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} WorkBridge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
