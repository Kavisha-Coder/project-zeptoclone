import Footer from '../components/Footer'
import '../styles/pages.css'

const pressCoverage = [
  { outlet: 'Economic Times', headline: 'Zepto disrupts Indian grocery market with 10-minute delivery model', date: 'Jun 20, 2026', color: '#1565c0' },
  { outlet: 'TechCrunch', headline: 'India\'s Zepto valued at $3.6B in latest funding round', date: 'Jun 15, 2026', color: '#0c831f' },
  { outlet: 'Forbes', headline: 'How two Stanford dropouts are revolutionizing Indian e-commerce', date: 'Jun 8, 2026', color: '#c62828' },
  { outlet: 'NDTV', headline: 'Zepto launches electric delivery fleet in Mumbai and Delhi', date: 'May 30, 2026', color: '#ef6c00' },
  { outlet: 'Moneycontrol', headline: 'Zepto reports 3x revenue growth in FY2026', date: 'May 22, 2026', color: '#7b1fa2' },
  { outlet: 'Inc42', headline: 'Inside Zepto\'s dark store technology and logistics engine', date: 'May 15, 2026', color: '#00838f' },
  { outlet: 'YourStory', headline: 'From college roommates to startup founders: The Zepto story', date: 'May 8, 2026', color: '#e65100' },
  { outlet: 'LiveMint', headline: 'Zepto expands to 500 cities, plans 1000 dark stores by 2027', date: 'Apr 28, 2026', color: '#2e7d32' },
]

function PressPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>Zepto in the News</h1>
        <p>Read what the press is saying about India's fastest-growing quick commerce platform.</p>
      </div>

      <div className="page-section">
        <h2>Press Coverage</h2>
        <p className="page-section-sub">Featured stories from leading publications.</p>
        <div style={{ display: 'grid', gap: '14px' }}>
          {pressCoverage.map((item, i) => (
            <div className="press-card" key={i}>
              <div className="press-logo" style={{ color: item.color, fontWeight: 800, fontSize: '16px' }}>
                {item.outlet.split(' ').map(w => w[0]).join('')}
              </div>
              <div className="press-info">
                <h3>{item.headline}</h3>
                <div className="press-date">{item.outlet} · {item.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-section">
        <div className="media-kit">
          <h3>Media Kit</h3>
          <p>Download our brand assets, logos, and press materials for editorial use.</p>
          <a href="#" className="media-kit-btn" onClick={(e) => e.preventDefault()}>Download Media Kit</a>
        </div>
      </div>

      <div className="page-section" style={{ maxWidth: 600, margin: '0 auto' }}>
        <div className="contact-box">
          <h3>Press Inquiries</h3>
          <p>For media queries, interviews, and press partnerships, reach out to our communications team.</p>
          <a href="mailto:press@zeptonow.com" className="contact-email">press@zeptonow.com</a>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default PressPage
