import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'
import '../styles/tracking.css'

const STEPS = [
  { key: 'Placed', label: 'Order Placed', icon: '✓', desc: 'Your order has been placed successfully' },
  { key: 'Confirmed', label: 'Order Confirmed', icon: '✓', desc: 'Your order has been confirmed' },
  { key: 'Packed', label: 'Packed', icon: '⚙', desc: 'Your order is being prepared' },
  { key: 'Ready for Delivery', label: 'Ready for Delivery', icon: '📦', desc: 'Your order is ready to be picked up' },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: '🚚', desc: 'Your order is on the way' },
  { key: 'Delivered', label: 'Delivered', icon: '✅', desc: 'Your order has been delivered' }
]

function getStepIndex(status) {
  return STEPS.findIndex(s => s.key === status)
}

function getStepTime(createdAt, stepIndex) {
  const created = new Date(createdAt)
  const offsets = [0, 2, 5, 10, 20, 30]
  const stepDate = new Date(created.getTime() + (offsets[stepIndex] || 0) * 60000)
  return stepDate.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const statusLabels = {
  'Placed': 'Order Placed',
  'Confirmed': 'Order Confirmed',
  'Packed': 'Packed',
  'Ready for Delivery': 'Ready for Delivery',
  'Out for Delivery': 'Out for Delivery',
  'Delivered': 'Delivered',
  'Cancelled': 'Cancelled'
}

const statusMessages = {
  'Placed': 'Your order has been placed and is awaiting confirmation.',
  'Confirmed': 'Your order has been confirmed and will be processed shortly.',
  'Packed': 'Our team is preparing your order with care.',
  'Ready for Delivery': 'Your order is ready and waiting for pickup.',
  'Out for Delivery': 'Your order is on its way to you! Keep your phone handy.',
  'Delivered': 'Your order has been delivered successfully. Enjoy!',
  'Cancelled': 'Your order has been cancelled.'
}

function TrackOrderPage() {
  const { orderId } = useParams()
  const { orders } = useAuth()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrderById(orderId)
        setOrder(data)
      } catch {
        const localOrder = orders.find(o => (o._id || o.id) === orderId)
        setOrder(localOrder || null)
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [orderId, orders])

  if (loading) {
    return (
      <div className="track-page">
        <div className="track-header">
          <Link to="/" className="track-logo">zepto</Link>
          <h1>Track Order</h1>
        </div>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h2 style={{ color: 'var(--text)' }}>Loading order details...</h2>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="track-page">
        <div className="track-header">
          <Link to="/" className="track-logo">zepto</Link>
          <h1>Track Order</h1>
        </div>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>&#x1F50D;</div>
          <h2 style={{ color: 'var(--text)', marginBottom: '8px' }}>Order Not Found</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            We couldn&apos;t find this order. Check your order ID and try again.
          </p>
          <Link to="/" style={{
            display: 'inline-block',
            padding: '14px 32px',
            background: '#7b2cff',
            color: '#fff',
            borderRadius: '10px',
            fontWeight: 700,
            textDecoration: 'none'
          }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  const currentStepIndex = getStepIndex(order.status)

  const deliveryDate = new Date(order.createdAt)
  deliveryDate.setMinutes(deliveryDate.getMinutes() + 25)
  const formatTime = deliveryDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  const orderItems = order.items?.map(item => {
    if (item.product && typeof item.product === 'object' && item.product._id) {
      return { name: item.product.name, price: item.product.price, image: item.product.images?.[0] || '', qty: item.quantity }
    }
    return { name: item.name, price: item.price, image: item.image || '', qty: item.qty || item.quantity }
  }) || []

  return (
    <div className="track-page">
      <div className="track-header">
        <Link to="/" className="track-logo">zepto</Link>
        <h1>Track Order</h1>
        <Link to="/" className="track-back">
          <i className="ri-arrow-left-line"></i> Home
        </Link>
      </div>

      <div className="track-container">
        <div className="track-main">
          <div className="track-status-banner">
            <div className="track-status-top">
              <div className="track-status-label">{statusLabels[order.status] || order.status}</div>
              <span className={`track-status-badge ${order.status?.toLowerCase().replace(/\s+/g, '_')}`}>
                {order.status}
              </span>
            </div>
            <div className="track-status-sub">{statusMessages[order.status] || 'Order status update.'}</div>
            <div className="track-order-id">Order ID: <span>{order.orderNumber || order._id}</span></div>
          </div>

          <div className="track-timeline">
            <h2>Order Timeline</h2>
            <div className="track-steps">
              {STEPS.map((step, i) => {
                let state = 'pending'
                if (currentStepIndex >= 0 && i < currentStepIndex) state = 'done'
                else if (currentStepIndex >= 0 && i === currentStepIndex) state = 'active'
                else if (order.status === 'Cancelled') state = 'pending'

                return (
                  <div className={`track-step ${state}`} key={step.key}>
                    <div className="track-step-icon">
                      {state === 'done' ? '✓' : step.icon}
                    </div>
                    <div className="track-step-content">
                      <div className="track-step-title">{step.label}</div>
                      <div className="track-step-desc">{step.desc}</div>
                      {(state === 'done' || state === 'active') && (
                        <div className="track-step-time">{getStepTime(order.createdAt, i)}</div>
                      )}
                    </div>
                  </div>
                )
              })}
              {order.status === 'Cancelled' && (
                <div className="track-step active">
                  <div className="track-step-icon">❌</div>
                  <div className="track-step-content">
                    <div className="track-step-title">Cancelled</div>
                    <div className="track-step-desc">Your order has been cancelled</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
            <div className="track-eta">
              <div className="track-eta-icon">🚚</div>
              <div className="track-eta-label">Estimated Delivery</div>
              <div className="track-eta-time">Today by {formatTime}</div>
            </div>
          )}
        </div>

        <div className="track-sidebar">
          <div className="track-sidebar-card">
            <h3><i className="ri-shopping-bag-line"></i> Order Items</h3>
            {orderItems.map((item, i) => (
              <div className="track-item" key={i}>
                {item.image ? (
                  <img src={item.image} alt={item.name} className="track-item-img" />
                ) : (
                  <div className="track-item-img" style={{display:'flex',alignItems:'center',justifyContent:'center',background:'#f0f0f0',fontSize:'14px',fontWeight:'600',color:'#888'}}>
                    {item.name?.charAt(0) || '?'}
                  </div>
                )}
                <div className="track-item-info">
                  <div className="track-item-name">{item.name}</div>
                  <div className="track-item-qty">Qty: {item.qty}</div>
                </div>
                <div className="track-item-price">{'\u20B9'}{item.price * item.qty}</div>
              </div>
            ))}
            {order.subtotal !== undefined && (
              <>
                <div className="track-summary-row">
                  <span>Subtotal</span>
                  <span>{'\u20B9'}{order.subtotal}</span>
                </div>
                {order.deliveryFee !== undefined && (
                  <div className="track-summary-row">
                    <span>Delivery</span>
                    <span>{'\u20B9'}{order.deliveryFee}</span>
                  </div>
                )}
                {order.handlingCharge !== undefined && (
                  <div className="track-summary-row">
                    <span>Handling</span>
                    <span>{'\u20B9'}{order.handlingCharge}</span>
                  </div>
                )}
                {order.tax !== undefined && (
                  <div className="track-summary-row">
                    <span>Tax</span>
                    <span>{'\u20B9'}{order.tax}</span>
                  </div>
                )}
                <div className="track-summary-row total">
                  <span>Total</span>
                  <span>{'\u20B9'}{order.finalAmount || order.total}</span>
                </div>
              </>
            )}
          </div>

          {(order.deliveryAddress || order.address) && (
            <div className="track-sidebar-card">
              <h3><i className="ri-map-pin-line"></i> Delivery Address</h3>
              <div className="track-address-text">
                {order.deliveryAddress
                  ? `${order.deliveryAddress.street}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state} - ${order.deliveryAddress.pincode}`
                  : order.address?.fullAddress || order.address?.address || 'N/A'
                }
              </div>
              <div className="track-address-phone">
                <i className="ri-phone-line"></i> {order.deliveryAddress?.phone || order.address?.phone || 'N/A'}
              </div>
            </div>
          )}

          <div className="track-sidebar-card">
            <h3><i className="ri-bank-card-line"></i> Payment</h3>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              {order.paymentMethod}
            </div>
            <button className="track-help-btn" onClick={() => setShowHelp(true)}>Need Help?</button>
          </div>
        </div>
      </div>

      {showHelp && (
        <div className="track-help-overlay" onClick={() => setShowHelp(false)}>
          <div className="track-help-modal" onClick={e => e.stopPropagation()}>
            <div className="track-help-header">
              <h3>Need Help?</h3>
              <button className="track-help-close" onClick={() => setShowHelp(false)}>&times;</button>
            </div>
            <div className="track-help-body">
              <div className="track-help-option">
                <i className="ri-phone-line"></i>
                <div>
                  <div className="track-help-label">Call Us</div>
                  <a href="tel:+918012345678" className="track-help-value">+91 80-1234-5678</a>
                </div>
              </div>
              <div className="track-help-option">
                <i className="ri-mail-line"></i>
                <div>
                  <div className="track-help-label">Email Us</div>
                  <a href="mailto:support@zepto.com" className="track-help-value">support@zepto.com</a>
                </div>
              </div>
              <div className="track-help-option">
                <i className="ri-chat-3-line"></i>
                <div>
                  <div className="track-help-label">Live Chat</div>
                  <span className="track-help-value">Available 24/7</span>
                </div>
              </div>
            </div>
            <p className="track-help-note">Our support team typically responds within 5 minutes.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default TrackOrderPage
