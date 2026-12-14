import { Link } from 'react-router-dom';
import './LandingPage.css';

const FEATURES = [
  {
    title: 'Post Projects Fast',
    description:
      'Describe your scope, set your budget, and receive tailored proposals from vetted freelancers.',
  },
  {
    title: 'Hire With Confidence',
    description:
      'Review freelancer profiles, skills, and portfolios before accepting the best fit.',
  },
  {
    title: 'Track Every Milestone',
    description:
      'Stay aligned from kickoff to completion with clear project statuses and direct messaging.',
  },
];

const CATEGORIES = [
  'Web Development',
  'UI/UX Design',
  'Mobile Apps',
  'Data & Analytics',
  'Content Writing',
  'Digital Marketing',
];

export default function LandingPage() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-badge">Freelance Marketplace</span>
            <h1>Find the right talent. Deliver work that matters.</h1>
            <p>
              WorkBridge connects businesses with skilled independent
              professionals. Post a project in minutes or browse opportunities
              matched to your expertise.
            </p>
            <div className="hero-cta">
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/projects" className="btn btn-outline">
                Browse Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">How WorkBridge Works</h2>
          <div className="grid-3">
            {FEATURES.map((item) => (
              <div key={item.title} className="card feature-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Popular Categories</h2>
          <div className="category-grid">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                to="/projects"
                className="card category-card"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
