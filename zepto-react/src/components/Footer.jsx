import { Link } from 'react-router-dom'

const footerCategories = [
  { label: 'Vegetables & Fruits', path: '/category/fresh' },
  { label: 'Cold Drinks & Juices', path: '/category/cafe' },
  { label: 'Snacks & Branded Foods', path: '/category/cafe' },
  { label: 'Dairy & Breakfast', path: '/category/fresh' },
]

const usefulLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Careers', path: '/careers' },
  { label: 'Blog', path: '/blog' },
  { label: 'Press', path: '/press' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <Link to="/" className="logo" style={{ color: '#7b2cff', textDecoration: 'none' }}>zepto</Link>
          <p>Your favourite groceries, delivered in minutes.</p>
        </div>
        <div className="footer-col">
          <h4>Useful Links</h4>
          {usefulLinks.map(link => (
            <Link to={link.path} key={link.label}>{link.label}</Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Categories</h4>
          {footerCategories.map(cat => (
            <Link to={cat.path} key={cat.label}>{cat.label}</Link>
          ))}
        </div>
        <div className="footer-col">
          <h4>Download App</h4>
          <a
            href="https://play.google.com/store/search?q=zepto&c=apps&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className="store-btn"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <i className="fa-brands fa-google-play"></i>
            <span>Google Play</span>
          </a>
          <div className="social-icons">
            <a href="https://www.instagram.com/zeptonow?igsh=MTFieWF1dG9rOHgxYQ==" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://x.com/ZeptoNow" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="https://www.facebook.com/Zeptonow" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-facebook"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
