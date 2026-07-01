import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'
import '../styles/checkout.css'

const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', desc: 'Google Pay, PhonePe, Paytm', icon: '📱', iconClass: 'upi' },
  { id: 'card', name: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: '💳', iconClass: 'card' },
  { id: 'netbanking', name: 'Net Banking', desc: 'All major banks', icon: '🏦', iconClass: 'netbanking' },
  { id: 'cod', name: 'Cash on Delivery', desc: 'Pay when you receive', icon: '💵', iconClass: 'cod' }
]

function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart()
  const { user, isAuthenticated, addresses, addOrder, loadAddresses, refreshOrders } = useAuth()
  const navigate = useNavigate()

  const [selectedAddress, setSelectedAddress] = useState(null)
  const [selectedPayment, setSelectedPayment] = useState('upi')
  const [step, setStep] = useState(1)
  const [orderLoading, setOrderLoading] = useState(false)
  const [orderError, setOrderError] = useState('')

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0]
      setSelectedAddress(defaultAddr?._id || defaultAddr?.id || null)
    }
  }, [addresses, selectedAddress])

  useEffect(() => {
    if (isAuthenticated) loadAddresses?.()
  }, [isAuthenticated]) // eslint-disable-line react-hooks/exhaustive-deps

  const subtotal = getTotalPrice()
  const DELIVERY_FEE = subtotal > 300 ? 0 : 29
  const HANDLING_CHARGE = 4
  const total = subtotal + DELIVERY_FEE + HANDLING_CHARGE

  const selectedAddr = addresses.find(a => (a._id || a.id) === selectedAddress)
  const paymentMethodName = PAYMENT_METHODS.find(p => p.id === selectedPayment)?.name || 'UPI'

  const handlePlaceOrder = async () => {
    if (!selectedAddr) return
    setOrderLoading(true)
    setOrderError('')
    try {
      let order
      try {
        order = await orderService.createOrder(selectedAddress, paymentMethodName)
      } catch {
        order = addOrder({
          items: items.map(i => ({ ...i })),
          address: selectedAddr,
          paymentMethod: paymentMethodName,
          subtotal,
          deliveryFee: DELIVERY_FEE,
          handlingCharge: HANDLING_CHARGE,
          total
        })
      }
      clearCart()
      if (order._id && !order._id.startsWith('ORD')) {
        await refreshOrders()
      }
      navigate(`/order/${order._id || order.id}`)
    } catch (err) {
      setOrderError(err.message || 'Failed to place order. Please try again.')
    } finally {
      setOrderLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="checkout-page">
        <div className="checkout-header">
          <Link to="/" className="checkout-logo">zepto</Link>
          <h1>Checkout</h1>
        </div>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <h2 style={{ color: 'var(--text)', marginBottom: '12px' }}>Please login to checkout</h2>
          <Link to="/" style={{
            display: 'inline-block', padding: '14px 32px', background: '#7b2cff',
            color: '#fff', borderRadius: '10px', fontWeight: 700, textDecoration: 'none'
          }}>Go to Home</Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-header">
          <Link to="/" className="checkout-logo">zepto</Link>
          <h1>Checkout</h1>
        </div>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>&#x1F6D2;</div>
          <h2 style={{ color: 'var(--text)', marginBottom: '12px' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Add items to your cart to proceed with checkout.</p>
          <Link to="/" style={{
            display: 'inline-block', padding: '14px 32px', background: '#7b2cff',
            color: '#fff', borderRadius: '10px', fontWeight: 700, textDecoration: 'none'
          }}>Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <Link to="/" className="checkout-logo">zepto</Link>
        <h1>Checkout</h1>
        <Link to="/" className="checkout-back">
          <i className="ri-arrow-left-line"></i> Back to Shop
        </Link>
      </div>

      <div className="checkout-container">
        <div className="checkout-main">
          <div className="checkout-steps">
            <div className={`checkout-step ${step >= 1 ? (step > 1 ? 'done' : 'active') : ''}`}>
              <span className="checkout-step-num">{step > 1 ? '&#x2713;' : '1'}</span>
              Address
            </div>
            <div className={`checkout-step ${step >= 2 ? (step > 2 ? 'done' : 'active') : ''}`}>
              <span className="checkout-step-num">{step > 2 ? '&#x2713;' : '2'}</span>
              Payment
            </div>
            <div className={`checkout-step ${step >= 3 ? 'active' : ''}`}>
              <span className="checkout-step-num">3</span>
              Review
            </div>
          </div>

          {step === 1 && (
            <div className="checkout-card">
              <h2><i className="ri-map-pin-line"></i> Delivery Address</h2>
              {addresses.length === 0 ? (
                <div className="checkout-no-address">
                  <p>No saved addresses. Add one to continue.</p>
                  <Link to="/dashboard" className="checkout-add-address-btn">
                    <i className="ri-add-line"></i> Add Address
                  </Link>
                </div>
              ) : (
                <>
                  <div className="checkout-address-list">
                    {addresses.map(addr => (
                      <div
                        key={addr._id || addr.id}
                        className={`checkout-address-option ${selectedAddress === (addr._id || addr.id) ? 'selected' : ''}`}
                        onClick={() => setSelectedAddress(addr._id || addr.id)}
                      >
                        <div className="checkout-address-radio"></div>
                        <div className="checkout-address-info">
                          <div className="checkout-address-name">
                            {addr.name || 'Home'}
                          </div>
                          <div className="checkout-address-text">
                            {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                          </div>
                          <div className="checkout-address-phone">
                            <i className="ri-phone-line"></i> {addr.phone || user?.phone || 'N/A'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    className="checkout-place-btn"
                    style={{ marginTop: '16px', background: '#7b2cff' }}
                    onClick={() => selectedAddress && setStep(2)}
                    disabled={!selectedAddress}
                  >
                    Continue to Payment
                  </button>
                </>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="checkout-card">
              <h2><i className="ri-bank-card-line"></i> Payment Method</h2>
              <div className="checkout-payment-list">
                {PAYMENT_METHODS.map(method => (
                  <div
                    key={method.id}
                    className={`checkout-payment-option ${selectedPayment === method.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPayment(method.id)}
                  >
                    <div className={`checkout-payment-icon ${method.iconClass}`}>
                      {method.icon}
                    </div>
                    <div className="checkout-payment-info">
                      <div className="checkout-payment-name">{method.name}</div>
                      <div className="checkout-payment-desc">{method.desc}</div>
                    </div>
                    <div className="checkout-payment-radio"></div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button
                  className="checkout-place-btn"
                  style={{ background: '#666', flex: 1 }}
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  className="checkout-place-btn"
                  style={{ background: '#7b2cff', flex: 2 }}
                  onClick={() => setStep(3)}
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="checkout-card">
              <h2><i className="ri-file-check-line"></i> Order Review</h2>
              <div className="checkout-address-option selected" style={{ marginBottom: '16px', cursor: 'default' }}>
                <div className="checkout-address-radio"></div>
                <div className="checkout-address-info">
                  <div className="checkout-address-name">
                    {selectedAddr?.name || 'Home'}
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 400, marginLeft: '8px' }}>
                      {selectedAddr?.street}, {selectedAddr?.city}
                    </span>
                  </div>
                </div>
              </div>
              <div className="checkout-payment-option selected" style={{ cursor: 'default' }}>
                <div className={`checkout-payment-icon ${PAYMENT_METHODS.find(p => p.id === selectedPayment)?.iconClass}`}>
                  {PAYMENT_METHODS.find(p => p.id === selectedPayment)?.icon}
                </div>
                <div className="checkout-payment-info">
                  <div className="checkout-payment-name">
                    {PAYMENT_METHODS.find(p => p.id === selectedPayment)?.name}
                  </div>
                </div>
                <div className="checkout-payment-radio"></div>
              </div>
              {orderError && (
                <p style={{ color: '#e53e3e', fontSize: '13px', marginBottom: '12px', textAlign: 'center' }}>{orderError}</p>
              )}
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button
                  className="checkout-place-btn"
                  style={{ background: '#666', flex: 1 }}
                  onClick={() => setStep(2)}
                  disabled={orderLoading}
                >
                  Back
                </button>
                <button
                  className="checkout-place-btn"
                  style={{ flex: 2 }}
                  onClick={handlePlaceOrder}
                  disabled={orderLoading}
                >
                  {orderLoading ? 'Placing Order...' : `Place Order — \u20B9${total}`}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="checkout-sidebar">
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="checkout-summary-items">
              {items.map(item => (
                <div className="checkout-summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} className="checkout-summary-img" />
                  <div className="checkout-summary-item-info">
                    <div className="checkout-summary-item-name">{item.name}</div>
                    <div className="checkout-summary-item-qty">Qty: {item.qty}</div>
                  </div>
                  <div className="checkout-summary-item-price">{'\u20B9'}{item.price * item.qty}</div>
                </div>
              ))}
            </div>
            <div className="checkout-summary-row">
              <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>{'\u20B9'}{subtotal}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Delivery Fee</span>
              <span>{'\u20B9'}{DELIVERY_FEE}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Handling Charge</span>
              <span>{'\u20B9'}{HANDLING_CHARGE}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Discount</span>
              <span className="green">-{'\u20B9'}0</span>
            </div>
            <div className="checkout-summary-row total">
              <span>Total</span>
              <span>{'\u20B9'}{total}</span>
            </div>
          </div>
          <div className="checkout-secure">
            <i className="ri-shield-check-line"></i>
            Your payment is secure and encrypted
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
