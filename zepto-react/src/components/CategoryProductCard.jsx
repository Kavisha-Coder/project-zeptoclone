import { useCart } from '../context/CartContext'
import { useState } from 'react'

function CategoryProductCard({ product, onClick }) {
  const { addItem, getItemQty, updateQty } = useCart()
  const qty = getItemQty(product.name)
  const [imgError, setImgError] = useState(false)

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem({
      id: product.name,
      name: product.name,
      price: product.price,
      image: product.img,
      weight: product.weight || product.w || product.specs || ''
    })
  }

  const handleMinus = (e) => {
    e.stopPropagation()
    updateQty(product.name, -1)
  }

  const handlePlus = (e) => {
    e.stopPropagation()
    updateQty(product.name, 1)
  }

  return (
    <div className="cat-card" onClick={onClick}>
      <div className="cat-card-img-wrap">
        {imgError ? (
          <div className="cat-card-img-fallback" style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',background:'#f0f0f0',borderRadius:'8px',fontSize:'14px',fontWeight:'600',color:'#888'}}>
            {product.name?.charAt(0) || '?'}
          </div>
        ) : (
          <img src={product.img} alt={product.name} onError={() => setImgError(true)} />
        )}
        <div className="cat-price-tag">₹{product.price}</div>
        <div className={`cat-qty-wrap ${qty > 0 ? 'added' : ''}`}>
          {qty === 0 ? (
            <button className="cat-add-btn" onClick={handleAdd}>ADD</button>
          ) : (
            <>
              <button onClick={handleMinus}>−</button>
              <span>{qty}</span>
              <button onClick={handlePlus}>+</button>
            </>
          )}
        </div>
      </div>
      <div className="cat-card-name">{product.name}</div>
      <div className="cat-card-weight">{product.weight || product.w || product.specs || ''}</div>
      {product.rating && <div className="cat-card-rating">⭐ {product.rating}</div>}
      <div className="cat-card-price-row">
        <span className="cat-card-price">₹{product.price}</span>
        {product.mrp && <span className="cat-card-mrp">₹{product.mrp}</span>}
      </div>
      {product.discount && <div className="cat-card-discount">{product.discount}</div>}
      {product.tag && <div className="cat-card-tag">{product.tag}</div>}
    </div>
  )
}

export default CategoryProductCard
