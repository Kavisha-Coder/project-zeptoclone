import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import '../styles/pages.css'

const values = [
  { icon: '⚡', title: 'Speed', desc: 'We deliver groceries in under 10 minutes. Our dark store model and hyperlocal logistics make instant delivery possible.', color: 'orange' },
  { icon: '🏆', title: 'Quality', desc: 'Every product goes through strict quality checks. We partner directly with brands and farmers to ensure freshness.', color: 'green' },
  { icon: '💰', title: 'Affordability', desc: 'No middlemen, no markups. We pass on the savings directly to you with competitive prices every day.', color: 'blue' },
  { icon: '🤝', title: 'Trust', desc: 'Transparent pricing, easy returns, and 24/7 customer support. Your trust is our most valuable asset.', color: 'purple' },
]

const team = [
  { name: 'Adit Palicha', role: 'Co-Founder & CEO', emoji: '👨‍💼' },
  { name: 'Kaivalya Vohra', role: 'Co-Founder & CTO', emoji: '👨‍💻' },
  { name: 'Nitin Kumar', role: 'VP, Operations', emoji: '📊' },
  { name: 'Rachel Sharma', role: 'Head of Marketing', emoji: '📣' },
]

function AboutPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>About Zepto</h1>
        <p>We're on a mission to deliver groceries to your doorstep in under 10 minutes. Founded in 2021, Zepto is India's fastest-growing quick commerce platform.</p>
      </div>

      <div className="page-section">
        <h2>Our Story</h2>
        <p className="page-section-sub">
          Zepto was born out of a simple insight — why should getting groceries take hours when it can take minutes? Founded by Stanford dropouts Adit Palicha and Kaivalya Vohra, we started with a vision to fundamentally change how India shops for groceries. Today, we serve millions of customers across 500+ cities, delivering everything from fresh fruits to electronics in under 10 minutes.
        </p>
      </div>

      <div className="stats-row" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 30px' }}>
        <div className="stat-item">
          <div className="stat-num">10M+</div>
          <div className="stat-label">Monthly Orders</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">500+</div>
          <div className="stat-label">Cities Served</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">50,000+</div>
          <div className="stat-label">Products Available</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">&lt;10</div>
          <div className="stat-label">Minutes Delivery</div>
        </div>
      </div>

      <div className="page-section">
        <h2>Our Values</h2>
        <p className="page-section-sub">These core principles guide every decision we make at Zepto.</p>
        <div className="cards-grid">
          {values.map(v => (
            <div className="info-card" key={v.title}>
              <div className={`info-card-icon ${v.color}`}>{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <h2>Leadership Team</h2>
        <p className="page-section-sub">Meet the people building the future of quick commerce in India.</p>
        <div className="cards-grid">
          {team.map(m => (
            <div className="info-card" key={m.name} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>{m.emoji}</div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section" style={{ textAlign: 'center' }}>
        <h2>Join Us</h2>
        <p className="page-section-sub">We're always looking for talented people to join our mission.</p>
        <Link to="/careers" style={{
          display: 'inline-block',
          padding: '14px 32px',
          background: '#7b2cff',
          color: '#fff',
          borderRadius: '10px',
          fontWeight: 700,
          textDecoration: 'none',
          fontSize: '15px'
        }}>
          View Open Positions →
        </Link>
      </div>

      <Footer />
    </div>
  )
}

export default AboutPage
