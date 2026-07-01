import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Navbar({ searchQuery, setSearchQuery, onLoginClick, onLocationClick, onCartClick, location }) {
  const { getTotalCount } = useCart()
  const { user, isAuthenticated } = useAuth()
  const count = getTotalCount()
  const navigate = useNavigate()

  const handleSearchKey = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  return (
    <header className="navbar">
      <div className="left-section">
        <Link to="/" className="logo">zepto</Link>
        <div className="location" onClick={onLocationClick}>
          {location}
          <i className="fa-solid fa-chevron-down"></i>
        </div>
      </div>
      <div className="search-container">
        <i className="fa-solid fa-magnifying-glass"></i>
        <input
          type="text"
          placeholder='Search for "kurkure"'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchKey}
        />
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            style={{
              background: 'none',
              border: 'none',
              color: '#999',
              fontSize: '18px',
              cursor: 'pointer',
              padding: '0 4px',
              lineHeight: 1
            }}
          >
            ×
          </button>
        )}
      </div>
      <div className="right-section">
        {isAuthenticated ? (
          <Link to="/dashboard" className="icon-item" style={{ textDecoration: 'none' }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7b2cff, #a855f7)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
              marginBottom: 4
            }}>
              {user.avatar ? (
                <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                user.name?.charAt(0)?.toUpperCase() || 'U'
              )}
            </div>
            <span>{user.name?.split(' ')[0] || 'Account'}</span>
          </Link>
        ) : (
          <div className="icon-item" onClick={onLoginClick}>
            <i className="fa-regular fa-user"></i>
            <span>Login</span>
          </div>
        )}
        <div className="icon-item" onClick={onCartClick} style={{ position: 'relative' }}>
          <i className="fa-solid fa-cart-shopping"></i>
          <span>Cart</span>
          {count > 0 && <span className="cart-badge">{count > 99 ? '99+' : count}</span>}
        </div>
      </div>
    </header>
  )
}

export default Navbar
