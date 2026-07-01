import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { productService } from '../services/productService'

function ProductDetailPage() {
  const { id } = useParams()
  const { addItem, getItemQty } = useCart()
  const [activeImg, setActiveImg] = useState(0)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await productService.getProductById(id)
        setProduct(data)
        document.title = `${data.name} - Zepto`
      } catch {
        try {
          const raw = await import('../data/products.json')
          const all = raw.default?.products || raw.products || []
          const found = all.find(p => String(p.id) === String(id) || p._id === id)
          if (found) {
            setProduct({
              _id: found.id,
              name: found.name,
              price: found.price,
              images: [found.image],
              quantityUnit: found.weight,
              brand: found.name.split(' ')[0],
              discount: null,
            })
            document.title = `${found.name} - Zepto`
          }
        } catch {
          // ignore
        }
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  useEffect(() => {
    return () => { document.title = 'Zepto' }
  }, [])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', fontSize: '18px', color: '#999' }}>
        Loading product...
      </div>
    )
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', fontSize: '18px', color: '#999' }}>
        Product not found.
      </div>
    )
  }

  const productId = product._id || product.id
  const qty = getItemQty(productId)
  const images = product.images?.length ? product.images : [product.image].filter(Boolean)
  const highlights = [
    { label: 'Brand', value: product.brand || product.name?.split(' ')[0] || 'N/A' },
    { label: 'Weight', value: product.quantityUnit || product.weight || 'N/A' },
    { label: 'Key Feature', value: product.feature || 'N/A' },
    { label: 'Rating', value: product.rating || '4.0' }
  ]

  const handleAdd = () => {
    addItem({
      id: productId,
      name: product.name,
      price: product.price,
      image: images[0] || '',
      weight: product.quantityUnit || product.weight || '',
    })
  }

  return (
    <main className="detail-container">
      <div className="detail-gallery">
        <div className="detail-thumbnails">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className={`thumb ${activeImg === i ? 'active' : ''}`}
              onClick={() => setActiveImg(i)}
              alt=""
            />
          ))}
        </div>
        <div className="detail-main-image">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className={`detail-main-img ${activeImg === i ? 'active' : ''}`}
              alt=""
            />
          ))}
        </div>
      </div>
      <div className="detail-info">
        <div className="detail-highlights-box">
          <h2>Highlights</h2>
          {highlights.map(h => (
            <div className="highlight-row" key={h.label}>
              <span className="highlight-label">{h.label}</span>
              <span className="highlight-value">{h.value}</span>
            </div>
          ))}
        </div>
        <div className="detail-price-row">
          <div className="detail-prices">
            <span className="price">&#x20B9;{product.price}</span>
            {product.discount && <span className="old-price">&#x20B9;{Math.round(product.price / (1 - product.discount / 100))}</span>}
          </div>
          {product.discount && <p className="discount">{product.discount}% off</p>}
        </div>
        <button className="detail-add-btn" onClick={handleAdd}>
          {qty > 0 ? `Add To Cart (Qty: ${qty})` : 'Add To Cart'}
        </button>
        <div className="detail-description">
          <h3>About Product</h3>
          <p>{product.name} is a quality product available at the best price. Perfect for daily use with great value for money.</p>
        </div>
      </div>
    </main>
  )
}

export default ProductDetailPage
