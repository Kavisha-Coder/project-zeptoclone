import { useMemo } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import rawProducts from '../data/products.json'
import { cafeData, homeData, toysData, freshData, electronicsData, mobileData, beautyData, fashionData } from '../data/categoryData'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import '../styles/search.css'

const categoryDatas = [cafeData, homeData, toysData, freshData, electronicsData, mobileData, beautyData, fashionData]

const SUGGESTIONS = ['milk', 'chips', 'cola', 'rice', 'oil', 'chocolate', 'bread', 'egg', 'coffee', 'shampoo']

function SearchResultsPage({ searchQuery, setSearchQuery }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { addItem, getItemQty, updateQty } = useCart()

  const allProducts = useMemo(() => {
    const main = rawProducts.products.map(p => ({
      id: p.id,
      name: p.name,
      price: p.price,
      oldPrice: p.oldPrice,
      image: p.image,
      weight: p.weight,
      section: p.section,
      source: 'main'
    }))

    const catProducts = []
    categoryDatas.forEach(cat => {
      cat.sections.forEach(sec => {
        sec.products.forEach(p => {
          catProducts.push({
            id: 'cat-' + p.name,
            name: p.name,
            price: p.price,
            oldPrice: p.mrp,
            image: p.img,
            weight: p.weight,
            section: sec.title,
            source: 'category'
          })
        })
      })
    })

    return [...main, ...catProducts]
  }, [])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.section && p.section.toLowerCase().includes(q)) ||
      (p.weight && p.weight.toLowerCase().includes(q))
    )
  }, [query, allProducts])

  const handleSearch = (q) => {
    setSearchQuery(q)
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  const handleAdd = (e, product) => {
    e.stopPropagation()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight
    })
  }

  const handleNavigate = (id) => {
    if (typeof id === 'string' && id.startsWith('cat-')) {
      return
    }
    navigate(`/product/${id}`)
  }

  return (
    <div className="search-page">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLoginClick={() => {}}
        onLocationClick={() => {}}
        onCartClick={() => {}}
        location="Select Location"
      />

      {query.trim() ? (
        <>
          <div className="search-results-header">
            <h1>Results for "<span>{query}</span>"</h1>
            <div className="search-results-count">
              {results.length} product{results.length !== 1 ? 's' : ''} found
            </div>
          </div>

          {results.length > 0 ? (
            <div className="search-results-grid">
              {results.map(product => {
                const qty = getItemQty(product.id)
                return (
                  <div
                    className="search-result-card"
                    key={product.id}
                    onClick={() => handleNavigate(product.id)}
                  >
                    <img src={product.image} alt={product.name} className="search-result-img" />
                    <div className="search-result-name">{product.name}</div>
                    <div className="search-result-weight">{product.weight}</div>
                    <div className="search-result-bottom">
                      <div>
                        <div className="search-result-price">₹{product.price}</div>
                        {product.oldPrice && <div className="search-result-mrp">₹{product.oldPrice}</div>}
                      </div>
                      {qty === 0 ? (
                        <button className="search-result-add" onClick={(e) => handleAdd(e, product)}>+</button>
                      ) : (
                        <div className="search-qty-controls">
                          <button className="search-qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(product.id, -1) }}>−</button>
                          <span className="search-qty-num">{qty}</span>
                          <button className="search-qty-btn" onClick={(e) => { e.stopPropagation(); updateQty(product.id, 1) }}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="search-no-results">
              <div className="search-no-results-icon">🔍</div>
              <h2>No results found</h2>
              <p>We couldn't find any products matching "{query}". Try searching for something else.</p>
              <div className="search-no-results-suggestions">
                {SUGGESTIONS.map(s => (
                  <button key={s} className="search-suggestion-chip" onClick={() => handleSearch(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="search-no-results">
          <div className="search-no-results-icon">🛒</div>
          <h2>Search for products</h2>
          <p>Type in the search bar to find products from across all categories.</p>
          <div className="search-no-results-suggestions">
            {SUGGESTIONS.map(s => (
              <button key={s} className="search-suggestion-chip" onClick={() => handleSearch(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default SearchResultsPage
