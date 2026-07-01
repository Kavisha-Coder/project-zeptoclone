import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addItem, getItemQty, updateQty } = useCart()
  const qty = getItemQty(product.id)
  const [imgError, setImgError] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight
    })
  }

  const handleMinus = (e) => {
    e.stopPropagation()
    updateQty(product.id, -1)
  }

  const handlePlus = (e) => {
    e.stopPropagation()
    updateQty(product.id, 1)
  }

  const handleClick = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-image">
        {imgError || !product.image ? (
          <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',background:'#f0f0f0',borderRadius:'8px',fontSize:'24px',fontWeight:'600',color:'#888'}}>
            {product.name?.charAt(0) || '?'}
          </div>
        ) : (
          <img src={product.image} alt={product.name} onError={() => setImgError(true)} />
        )}
        {product.isBestseller && <span className="tag">Bestseller</span>}
        <div className="cart-control">
          {qty === 0 && (
            <button className="add-btn" onClick={handleAdd}>ADD</button>
          )}
          {qty > 0 && (
            <div className="qty-box">
              <button className="minus-btn" onClick={handleMinus}>−</button>
              <span className="qty">{qty}</span>
              <button className="plus-btn" onClick={handlePlus}>+</button>
            </div>
          )}
        </div>
      </div>
      <div className="price-box">
        <span className="price">₹{product.price}</span>
        {product.oldPrice && <span className="old-price">₹{product.oldPrice}</span>}
      </div>
      {product.discount && <p className="discount">{product.discount}</p>}
      <h3>{product.name}</h3>
      <p className="weight">{product.weight}</p>
      {product.feature && <span className="feature">{product.feature}</span>}
      <div className="rating">{product.rating}</div>
    </div>
  )
}

export default ProductCard
