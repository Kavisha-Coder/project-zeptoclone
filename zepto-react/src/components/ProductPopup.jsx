import { useCart } from '../context/CartContext'

function ProductPopup({ product, onClose }) {
  const { addItem, getItemQty } = useCart()
  if (!product) return null

  const qty = getItemQty(product.name)

  const handleAdd = () => {
    addItem({
      id: product.name,
      name: product.name,
      price: product.price,
      image: product.img,
      weight: product.weight || product.w || product.specs || ''
    })
  }

  return (
    <div className="cat-overlay" onClick={onClose}>
      <div className="cat-popup" onClick={e => e.stopPropagation()}>
        <button className="cat-popup-close" onClick={onClose}>×</button>
        <img src={product.img} alt={product.name} className="cat-popup-img" />
        <h3>{product.name}</h3>
        {product.rating && <div className="cat-popup-rating">⭐ {product.rating}</div>}
        <div className="cat-popup-price-row">
          <span className="cat-popup-price">₹{product.price}</span>
          {product.mrp && <span className="cat-popup-mrp">₹{product.mrp}</span>}
        </div>
        {product.discount && <div className="cat-popup-discount">{product.discount}</div>}
        {product.desc && <p className="cat-popup-desc">{product.desc}</p>}
        <button className="cat-popup-btn" onClick={handleAdd}>
          {qty > 0 ? `Add More (Qty: ${qty})` : `Add to Cart — ₹${product.price}`}
        </button>
      </div>
    </div>
  )
}

export default ProductPopup
