import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function DashboardPage() {
  const { user, isAuthenticated, logout, updateProfile, addresses, addAddress, deleteAddress, orders } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    if (!isAuthenticated) navigate('/')
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) return null

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: '👤' },
    { id: 'orders', label: 'My Orders', icon: '📦' },
    { id: 'addresses', label: 'Addresses', icon: '📍' },
    { id: 'wishlist', label: 'Wishlist', icon: '❤️' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  return (
    <div className="dash-page">
      <div className="dash-header">
        <Link to="/" className="dash-logo">zepto</Link>
        <h1>My Account</h1>
        <Link to="/" className="dash-back">← Back to Shop</Link>
      </div>

      <div className="dash-container">
        <aside className="dash-sidebar">
          <div className="dash-user-info">
            <div className="dash-avatar">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                <span>{user.name?.charAt(0)?.toUpperCase() || 'U'}</span>
              )}
            </div>
            <div className="dash-user-name">{user.name}</div>
            <div className="dash-user-email">{user.email}</div>
          </div>

          <nav className="dash-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`dash-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="dash-nav-icon">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
            <button className="dash-nav-item dash-logout" onClick={() => { logout(); navigate('/') }}>
              <span className="dash-nav-icon">🚪</span>
              Logout
            </button>
          </nav>
        </aside>

        <main className="dash-content">
          {activeTab === 'profile' && <ProfileSection user={user} updateProfile={updateProfile} />}
          {activeTab === 'orders' && <OrdersSection orders={orders} />}
          {activeTab === 'addresses' && (
            <AddressesSection
              addresses={addresses}
              addAddress={addAddress}
              deleteAddress={deleteAddress}
            />
          )}
          {activeTab === 'wishlist' && <WishlistSection />}
          {activeTab === 'settings' && <SettingsSection logout={logout} navigate={navigate} />}
        </main>
      </div>
    </div>
  )
}

function ProfileSection({ user, updateProfile }) {
  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
  })
  const [avatarPreview, setAvatarPreview] = useState(user.avatar || '')
  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSaved(false)
  }

  const handleAvatar = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result)
        setSaved(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    updateProfile({ ...form, avatar: avatarPreview })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="dash-section">
      <h2>My Profile</h2>

      <div className="dash-profile-avatar">
        <div className="dash-avatar-large">
          {avatarPreview ? (
            <img src={avatarPreview} alt="Avatar" />
          ) : (
            <span>{user.name?.charAt(0)?.toUpperCase() || 'U'}</span>
          )}
        </div>
        <label className="dash-avatar-upload">
          Change Photo
          <input type="file" accept="image/*" onChange={handleAvatar} hidden />
        </label>
      </div>

      <div className="dash-form">
        <div className="dash-field">
          <label>Full Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="dash-field">
          <label>Email Address</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="dash-field">
          <label>Phone Number</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
        </div>
        <button className="dash-save-btn" onClick={handleSave}>
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}

function OrdersSection({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="dash-section">
        <h2>My Orders</h2>
        <div className="dash-empty">
          <div className="dash-empty-icon">📦</div>
          <h3>No orders yet</h3>
          <p>When you place an order, it will appear here.</p>
          <Link to="/" className="dash-empty-btn">Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="dash-section">
      <h2>My Orders ({orders.length})</h2>
      <div style={{ display: 'grid', gap: '14px' }}>
        {orders.map(order => {
          const statusLabels = {
            Placed: 'Placed',
            Confirmed: 'Confirmed',
            Packed: 'Packed',
            'Ready for Delivery': 'Ready for Delivery',
            'Out for Delivery': 'Out for Delivery',
            Delivered: 'Delivered',
            Cancelled: 'Cancelled',
          }
          const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short', year: 'numeric'
          })
          const orderId = order._id || order.id
          return (
            <Link
              to={`/order/${orderId}/track`}
              key={orderId}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                background: 'var(--bg)',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'box-shadow 0.15s',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'}
              onMouseOut={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={{ fontSize: '28px' }}>
                {order.status === 'Delivered' ? '✅' : order.status === 'Out for Delivery' ? '🚚' : '📦'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '2px' }}>
                  {order.orderNumber || orderId}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '2px' }}>
                  {date} · {order.items?.length || 0} item{(order.items?.length || 0) > 1 ? 's' : ''}
                </div>
                <div style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: order.status === 'Delivered' ? '#2e7d32' : order.status === 'Out for Delivery' ? '#7b1fa2' : '#ef6c00'
                }}>
                  {statusLabels[order.status] || order.status}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)' }}>
                  ₹{order.finalAmount || order.total}
                </div>
                <div style={{ fontSize: '20px', color: 'var(--text-muted)' }}>›</div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function AddressesSection({ addresses, addAddress, deleteAddress }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', street: '', city: '', state: '', pincode: '' })
  const [loading, setLoading] = useState(false)

  const resetForm = () => {
    setForm({ name: '', phone: '', street: '', city: '', state: '', pincode: '' })
    setShowForm(false)
  }

  const handleSave = async () => {
    if (!form.street || !form.city || !form.pincode) return
    setLoading(true)
    try {
      await addAddress({
        ...form,
        longitude: 72.8777,
        latitude: 19.0760,
      })
      resetForm()
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    await deleteAddress(id)
  }

  return (
    <div className="dash-section">
      <div className="dash-section-header">
        <h2>Addresses</h2>
        <button className="dash-add-btn" onClick={() => { resetForm(); setShowForm(true) }}>+ Add New</button>
      </div>

      {showForm && (
        <div className="dash-address-form">
          <div className="dash-form-row">
            <div className="dash-field">
              <label>Name</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
            </div>
            <div className="dash-field">
              <label>Phone</label>
              <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
            </div>
          </div>
          <div className="dash-field">
            <label>Street Address</label>
            <input type="text" value={form.street} onChange={e => setForm({ ...form, street: e.target.value })} placeholder="House no, Street, Area" />
          </div>
          <div className="dash-form-row">
            <div className="dash-field">
              <label>City</label>
              <input type="text" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
            </div>
            <div className="dash-field">
              <label>State</label>
              <input type="text" value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} />
            </div>
            <div className="dash-field">
              <label>Pincode</label>
              <input type="text" value={form.pincode} onChange={e => setForm({ ...form, pincode: e.target.value })} />
            </div>
          </div>
          <div className="dash-form-actions">
            <button className="dash-save-btn" onClick={handleSave} disabled={loading}>
              {loading ? 'Saving...' : 'Save Address'}
            </button>
            <button className="dash-cancel-btn" onClick={resetForm}>Cancel</button>
          </div>
        </div>
      )}

      {addresses.length === 0 && !showForm && (
        <div className="dash-empty">
          <div className="dash-empty-icon">📍</div>
          <h3>No addresses saved</h3>
          <p>Add an address for faster checkout.</p>
        </div>
      )}

      <div className="dash-address-list">
        {addresses.map(addr => (
          <div key={addr._id || addr.id} className="dash-address-card">
            <div className="dash-addr-label">{addr.name || 'Address'}</div>
            <div className="dash-addr-text">{addr.street}</div>
            <div className="dash-addr-text">{addr.city}, {addr.state} - {addr.pincode}</div>
            {addr.phone && <div className="dash-addr-phone">📞 {addr.phone}</div>}
            <div className="dash-addr-actions">
              <button className="dash-delete" onClick={() => handleDelete(addr._id || addr.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function WishlistSection() {
  return (
    <div className="dash-section">
      <h2>Wishlist</h2>
      <div className="dash-empty">
        <div className="dash-empty-icon">❤️</div>
        <h3>Your wishlist is empty</h3>
        <p>Save items you love to your wishlist.</p>
        <Link to="/" className="dash-empty-btn">Explore Products</Link>
      </div>
    </div>
  )
}

function SettingsSection({ logout, navigate }) {
  const { darkMode, toggleDarkMode } = useAuth()

  return (
    <div className="dash-section">
      <h2>Settings</h2>

      <div className="dash-settings-group">
        <div className="dash-setting-row">
          <div>
            <div className="dash-setting-label">Dark Mode</div>
            <div className="dash-setting-desc">Toggle dark mode theme</div>
          </div>
          <button
            className={`dash-toggle ${darkMode ? 'on' : ''}`}
            onClick={toggleDarkMode}
          >
            <span className="dash-toggle-knob" />
          </button>
        </div>

        <div className="dash-setting-row">
          <div>
            <div className="dash-setting-label">Email Notifications</div>
            <div className="dash-setting-desc">Receive order updates via email</div>
          </div>
          <button className="dash-toggle on">
            <span className="dash-toggle-knob" />
          </button>
        </div>

        <div className="dash-setting-row">
          <div>
            <div className="dash-setting-label">SMS Notifications</div>
            <div className="dash-setting-desc">Receive order updates via SMS</div>
          </div>
          <button className="dash-toggle">
            <span className="dash-toggle-knob" />
          </button>
        </div>
      </div>

      <button
        className="dash-logout-btn"
        onClick={() => { logout(); navigate('/') }}
      >
        🚪 Logout
      </button>
    </div>
  )
}

export default DashboardPage
