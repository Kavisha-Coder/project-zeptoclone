import { useMemo, useState, useEffect } from 'react'
import CategoryNav from '../components/CategoryNav'
import CategoryCards from '../components/CategoryCards'
import PromoSection from '../components/PromoSection'
import ProductSection from '../components/ProductSection'
import Footer from '../components/Footer'
import rawProducts from '../data/products.json'
import { productService } from '../services/productService'

const sections = [
  'Laundry Care', 'Rice', 'Hair Care', 'Dal', 'Personal Hygiene',
  'Ghee & Oil', 'Spices and Seasoning', 'Namkeens', 'Soft Drinks',
  'Juices & Healthy Drinks', 'Chocolates', 'Cakes & Indian Mithai',
  'Instant Food', 'Dairy Products', 'Breakfast Foods'
]

function HomePage({ searchQuery }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productService.getProducts()
      .then(apiProducts => {
        if (apiProducts && apiProducts.length > 0) {
          setProducts(apiProducts.map(p => ({
            id: p._id,
            name: p.name,
            price: p.price,
            oldPrice: p.oldPrice,
            discount: p.discount ? `₹${p.discount} OFF` : '',
            image: p.images?.[0] || '',
            weight: p.quantityUnit || '',
            feature: p.feature || '',
            rating: p.rating || '',
            section: p.section || 'General',
            isBestseller: p.isBestseller,
          })))
        } else {
          setProducts(rawProducts.products || [])
        }
      })
      .catch(() => {
        setProducts(rawProducts.products || [])
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products
    const q = searchQuery.toLowerCase()
    return products.filter(p => p.name.toLowerCase().includes(q))
  }, [searchQuery, products])

  const sectionProducts = useMemo(() => {
    const map = {}
    sections.forEach(s => { map[s] = [] })
    filteredProducts.forEach(p => {
      if (map[p.section]) map[p.section].push(p)
    })
    return map
  }, [filteredProducts])

  if (loading) {
    return (
      <main style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>&#x23F3;</div>
        <h2 style={{ color: 'var(--text)' }}>Loading products...</h2>
      </main>
    )
  }

  return (
    <main>
      <CategoryNav />
      {searchQuery ? (
        filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>&#x1F50D;</div>
            <h2 style={{ color: 'var(--text)', marginBottom: '8px' }}>No results found for &quot;{searchQuery}&quot;</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>Try searching for something else</p>
          </div>
        ) : (
          sections.map(title => (
            <ProductSection
              key={title}
              title={title}
              products={sectionProducts[title]}
            />
          ))
        )
      ) : (
        <>
          <CategoryCards />
          <PromoSection />
          {sections.map(title => (
            <ProductSection
              key={title}
              title={title}
              products={sectionProducts[title]}
            />
          ))}
        </>
      )}
      <Footer />
    </main>
  )
}

export default HomePage
