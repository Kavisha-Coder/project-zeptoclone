import { useState, useMemo } from 'react'
import { useCart } from '../context/CartContext'
import CategoryProductCard from './CategoryProductCard'
import ProductPopup from './ProductPopup'

function CategoryPage({ data }) {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [search, setSearch] = useState('')
  const { addItem, getItemQty, updateQty } = useCart()

  const allProducts = useMemo(() => data ? data.sections.flatMap(s => s.products) : [], [data])

  const searchResults = useMemo(() => {
    if (!search.trim()) return []
    const q = search.toLowerCase()
    return allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.weight && p.weight.toLowerCase().includes(q)) ||
      (p.desc && p.desc.toLowerCase().includes(q))
    )
  }, [search, allProducts])

  if (!data) return <div className="cat-not-found">Category not found.</div>

  const handleAdd = (e, product) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.img,
      weight: product.weight
    })
  }

  return (
    <div className="cat-page">
      {search.trim() ? (
        searchResults.length > 0 ? (
          <div className="cat-inline-results">
            <h2>{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for &quot;{search}&quot;</h2>
            <div className="cat-inline-grid">
              {searchResults.map(product => {
                const qty = getItemQty(product.id)
                return (
                  <div
                    className="search-result-card"
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <img src={product.img} alt={product.name} className="search-result-img" />
                    <div className="search-result-name">{product.name}</div>
                    <div className="search-result-weight">{product.weight}</div>
                    <div className="search-result-bottom">
                      <div className="search-result-price">{'\u20B9'}{product.price}</div>
                      {qty === 0 ? (
                        <button className="search-result-add" onClick={(e) => handleAdd(e, product)}>+</button>
                      ) : (
                        <div className="search-qty-controls">
                          <button className="search-qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(product.id, -1) }}>{'\u2212'}</button>
                          <span className="search-qty-num">{qty}</span>
                          <button className="search-qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(product.id, 1) }}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="search-no-results" style={{ paddingTop: '60px' }}>
            <div className="search-no-results-icon">{'\uD83D\uDD0D'}</div>
            <h2>No results found</h2>
            <p>No products matching &quot;{search}&quot; in {data.title}.</p>
            <button className="search-suggestion-chip" onClick={() => setSearch('')}>
              Clear search
            </button>
          </div>
        )
      ) : (
        data.sections.map((section, i) => (
          <div className="cat-section" key={i}>
            <div className="cat-section-header">
              <div>
                {section.subtitle && <div className="cat-section-subtitle">{section.subtitle}</div>}
                <h2 className="cat-section-title">{section.title}</h2>
              </div>
              <span className="cat-see-all">See All &rsaquo;</span>
            </div>
            <div className="cat-scroll-wrap">
              <div className="cat-grid-row">
                {section.products.map((product, j) => (
                  <CategoryProductCard
                    key={j}
                    product={product}
                    onClick={() => setSelectedProduct(product)}
                  />
                ))}
              </div>
            </div>
          </div>
        ))
      )}

      {selectedProduct && (
        <ProductPopup
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  )
}

export default CategoryPage
