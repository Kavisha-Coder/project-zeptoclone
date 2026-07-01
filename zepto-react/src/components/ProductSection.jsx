import ProductCard from './ProductCard'

function ProductSection({ title, products }) {
  if (!products || products.length === 0) return null

  return (
    <section className="product-section" id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="section-header">
        <h2>{title}</h2>
        <a href="#">See All ›</a>
      </div>
      <div className="product-container">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductSection
