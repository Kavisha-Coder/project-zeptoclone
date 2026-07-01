import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { orderService } from '../services/orderService'
import { useAuth } from '../context/AuthContext'
import '../styles/checkout.css'

function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { isAuthenticated, orders } = useAuth()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      if (!isAuthenticated) {
        setLoading(false)
        return
      }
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
  }, [orderId, isAuthenticated, orders])

  if (loading) {
    return (
      <div className="order-confirm-page">
        <div className="order-confirm-card">
          <h2>Loading order details...</h2>
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="order-confirm-page">
        <div className="order-confirm-card">
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>&#x1F50D;</div>
          <h1>Order Not Found</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            We couldn&apos;t find this order. It may have been placed from a different account.
          </p>
          <Link to="/" style={{
            display: 'inline-block', padding: '14px 32px', background: '#7b2cff',
            color: '#fff', borderRadius: '10px', fontWeight: 700, textDecoration: 'none'
          }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  const deliveryDate = new Date(order.createdAt)
  deliveryDate.setMinutes(deliveryDate.getMinutes() + 25)

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="order-confirm-page">
      <div className="order-confirm-card">
        <div className="order-confirm-icon">
          <i className="ri-check-line"></i>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p className="order-id">Order ID: <span>{order.orderNumber || order._id}</span></p>

        <div className="order-confirm-details">
          {order.items?.map((item, i) => (
            <div className="order-confirm-row" key={i}>
              <span>{item.product?.name || item.name} x {item.quantity}</span>
              <span>{'\u20B9'}{item.price * item.quantity}</span>
            </div>
          ))}
          {order.deliveryFee !== undefined && (
            <div className="order-confirm-row">
              <span>Delivery Fee</span>
              <span>{'\u20B9'}{order.deliveryFee}</span>
            </div>
          )}
          {order.tax !== undefined && (
            <div className="order-confirm-row">
              <span>Tax (5% GST)</span>
              <span>{'\u20B9'}{order.tax}</span>
            </div>
          )}
          {order.discountAmount > 0 && (
            <div className="order-confirm-row">
              <span>Discount</span>
              <span style={{ color: '#1fa64b' }}>-{'\u20B9'}{order.discountAmount}</span>
            </div>
          )}
          <div className="order-confirm-row total">
            <span>Total Paid</span>
            <span>{'\u20B9'}{order.finalAmount || order.total}</span>
          </div>
        </div>

        <div className="order-confirm-delivery">
          <i className="ri-truck-line"></i>
          <div className="order-confirm-delivery-text">
            <strong>Estimated Delivery: Today by {formatTime(deliveryDate)}</strong>
            <span>within 15-30 minutes</span>
          </div>
        </div>

        <div className="order-confirm-details" style={{ marginBottom: '24px', background: 'var(--bg-secondary)' }}>
          <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
            Delivery Address
          </div>
          <div style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {order.deliveryAddress?.street}, {order.deliveryAddress?.city}, {order.deliveryAddress?.state} - {order.deliveryAddress?.pincode}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Payment: {order.paymentMethod}
          </div>
        </div>

        <div className="order-confirm-btns">
          <Link to="/" className="order-confirm-shop">Continue Shopping</Link>
          <Link to={`/order/${order._id}/track`} className="order-confirm-track">Track Order</Link>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmationPage
