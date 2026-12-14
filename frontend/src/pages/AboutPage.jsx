export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      <div className="card" style={{ maxWidth: '760px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '1rem' }}>About WorkBridge</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          WorkBridge is a full-stack freelance marketplace built on the MERN
          stack (MongoDB, Express.js, React.js, and Node.js).
        </p>
        <p style={{ color: 'var(--text-muted)' }}>
          Clients can post projects, review proposals, and manage ongoing work,
          while freelancers can showcase their skills, submit proposals, and
          track their applications in one place.
        </p>
      </div>
    </div>
  );
}
