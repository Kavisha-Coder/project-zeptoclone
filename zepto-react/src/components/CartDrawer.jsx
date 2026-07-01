import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function CartDrawer({ isOpen, onClose }) {
  const { items: rawItems, updateQty, getTotalPrice } = useCart()
  const items = Array.isArray(rawItems) ? rawItems : []
  const navigate = useNavigate()

  const handleCheckout = () => {
    onClose()
    navigate('/checkout')
  }

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="cart-close" onClick={onClose}>&times;</button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">Your cart is empty</div>
          ) : (
            items.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-weight">{item.weight}</div>
                  <div className="cart-item-price">₹{item.price}</div>
                </div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <span>₹{getTotalPrice()}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout} disabled={items.length === 0}>Checkout</button>
        </div>
      </div>
    </>
  )
}

export default CartDrawer
