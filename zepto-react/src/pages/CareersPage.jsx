import Footer from '../components/Footer'
import '../styles/pages.css'

const perks = [
  { icon: '🚀', title: 'Fast-Paced Growth', desc: 'Work on problems that impact millions. Grow your career at the speed of quick commerce.', color: 'purple' },
  { icon: '🏠', title: 'Flexible Work', desc: 'Hybrid work model with flexible hours. We trust you to deliver results, not log hours.', color: 'blue' },
  { icon: '📈', title: 'Stock Options', desc: 'Every employee gets ESOPs. When Zepto grows, you grow with us.', color: 'green' },
  { icon: '🎓', title: 'Learning Budget', desc: 'Annual learning stipend for courses, conferences, and books. Never stop learning.', color: 'orange' },
  { icon: '🏥', title: 'Health Benefits', desc: 'Comprehensive health insurance for you and your family. Plus free consultations.', color: 'pink' },
  { icon: '🎉', title: 'Team Events', desc: 'Monthly team outings, quarterly offsites, and epic annual celebrations.', color: 'purple' },
]

const positions = [
  { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Mumbai', type: 'Full-time' },
  { title: 'Backend Engineer - Go/Python', dept: 'Engineering', location: 'Bangalore', type: 'Full-time' },
  { title: 'Product Manager - Growth', dept: 'Product', location: 'Mumbai', type: 'Full-time' },
  { title: 'UX Designer', dept: 'Design', location: 'Mumbai', type: 'Full-time' },
  { title: 'Data Scientist', dept: 'Data', location: 'Bangalore', type: 'Full-time' },
  { title: 'DevOps Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { title: 'Marketing Manager', dept: 'Marketing', location: 'Delhi', type: 'Full-time' },
  { title: 'Operations Manager', dept: 'Operations', location: 'Pune', type: 'Full-time' },
  { title: 'iOS Developer', dept: 'Engineering', location: 'Mumbai', type: 'Full-time' },
  { title: 'Quality Analyst', dept: 'Operations', location: 'Hyderabad', type: 'Full-time' },
]

function CareersPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Join Zepto</h1>
        <p>We're building the future of quick commerce in India. Come be a part of something extraordinary.</p>
      </div>

      <div className="page-section">
        <h2>Why Zepto?</h2>
        <p className="page-section-sub">We believe great companies are built by great people. Here's what makes Zepto special.</p>
        <div className="cards-grid">
          {perks.map(p => (
            <div className="info-card" key={p.title}>
              <div className={`info-card-icon ${p.color}`}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <h2>Open Positions</h2>
        <p className="page-section-sub">{positions.length} roles across engineering, product, design, and operations.</p>
        <div style={{ display: 'grid', gap: '12px' }}>
          {positions.map((pos, i) => (
            <div className="position-card" key={i}>
              <div className="position-info">
                <h3>{pos.title}</h3>
                <div className="position-meta">
                  <span>{pos.dept}</span>
                  <span>📍 {pos.location}</span>
                  <span>{pos.type}</span>
                </div>
              </div>
              <button className="position-apply">Apply</button>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section" style={{ textAlign: 'center' }}>
        <div className="media-kit">
          <h3>Don't see your role?</h3>
          <p>We're always looking for exceptional talent. Send us your resume and we'll get back to you.</p>
          <a href="mailto:careers@zeptonow.com" className="media-kit-btn">Send Your Resume</a>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CareersPage
