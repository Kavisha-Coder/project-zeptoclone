function PromoSection() {
  return (
    <section className="promo-section">
      <div className="promo-card left-banner">
        <h2>ALL NEW <span>ZEPTO</span> EXPERIENCE</h2>
        <div className="features">
          <div className="feature-box">
            <div className="feature-content">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <rect x="10" y="28" width="60" height="45" rx="6" fill="#7b2ad8"/>
                <path d="M25 28V20C25 13.373 30.373 8 37 8H43C49.627 8 55 13.373 55 20V28" stroke="#7b2ad8" strokeWidth="4" fill="none"/>
                <circle cx="40" cy="48" r="6" fill="#ede1fb"/>
                <rect x="38" y="52" width="4" height="8" rx="2" fill="#ede1fb"/>
              </svg>
              <h3>₹0 FEES</h3>
            </div>
          </div>
          <div className="feature-box">
            <div className="feature-content">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="32" fill="#f5c518"/>
                <circle cx="40" cy="40" r="26" fill="#e6b400"/>
                <text x="40" y="48" textAnchor="middle" fontSize="28" fontWeight="800" fill="#7b2ad8">₹</text>
              </svg>
              <h3>EVERYDAY <br /> LOW PRICES*</h3>
            </div>
          </div>
        </div>
        <div className="benefits">
          <span>✔ ₹0 Handling Fee</span>
          <span>✔ ₹0 Delivery Fee*</span>
          <span>✔ ₹0 Rain & Surge Fee</span>
        </div>
        <p className="note">*T&C Apply. Above specific minimum order value</p>
      </div>
      <div className="promo-card right-banner">
        <div className="overlay">
          <h1>Paan Corner</h1>
          <p>Get smoking accessories, fresheners & more in Minutes this IPL with Zepto!</p>
          <button>Order now</button>
        </div>
      </div>
    </section>
  )
}

export default PromoSection
