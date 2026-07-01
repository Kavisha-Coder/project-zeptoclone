import { useState } from 'react'
import Footer from '../components/Footer'
import '../styles/pages.css'

const categories = ['All', 'Product', 'Engineering', 'Culture', 'Growth', 'Sustainability']

const posts = [
  { title: 'How We Deliver Groceries in Under 10 Minutes', excerpt: 'A deep dive into our dark store model, route optimization algorithms, and the tech that powers instant delivery.', category: 'Engineering', date: 'Jun 25, 2026', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop' },
  { title: 'Zepto Raises $200M Series E Funding', excerpt: 'We\'re excited to announce our latest funding round led by top-tier investors. Here\'s what it means for our customers.', category: 'Growth', date: 'Jun 18, 2026', img: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop' },
  { title: 'Building a Sustainable Supply Chain', excerpt: 'Our commitment to reducing carbon footprint through electric vehicles, minimal packaging, and local sourcing.', category: 'Sustainability', date: 'Jun 10, 2026', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop' },
  { title: 'Meet Our New App Features', excerpt: 'Smart lists, recipe-based ordering, and personalized recommendations — explore what\'s new in the Zepto app.', category: 'Product', date: 'Jun 3, 2026', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop' },
  { title: 'Life at Zepto: Our Culture Deck', excerpt: 'What it\'s like to work at India\'s fastest-growing startup. Hear from our team members about their experiences.', category: 'Culture', date: 'May 28, 2026', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop' },
  { title: 'The Dark Store Revolution', excerpt: 'How micro-fulfillment centers are transforming urban grocery delivery across Indian cities.', category: 'Engineering', date: 'May 20, 2026', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop' },
  { title: 'Zepto Cafe: From Coffee to Cravings', excerpt: 'How we built a 10-minute food delivery service within our grocery platform. The story behind Zepto Cafe.', category: 'Product', date: 'May 14, 2026', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop' },
  { title: 'Zero Waste Initiative: Year One Review', excerpt: 'Our journey towards zero-waste delivery. Results, challenges, and what\'s next for our sustainability goals.', category: 'Sustainability', date: 'May 6, 2026', img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop' },
]

function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? posts : posts.filter(p => p.category === activeFilter)

  return (
    <div className="page">
      <div className="page-hero">
        <h1>Zepto Blog</h1>
        <p>Stories, insights, and updates from the world of quick commerce.</p>
      </div>

      <div className="page-section">
        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="cards-grid">
          {filtered.map((post, i) => (
            <div className="blog-card" key={i}>
              <img src={post.img} alt={post.title} className="blog-card-img" />
              <div className="blog-card-body">
                <span className="blog-card-tag">{post.category}</span>
                <div className="blog-card-title">{post.title}</div>
                <div className="blog-card-excerpt">{post.excerpt}</div>
                <div className="blog-card-date">{post.date}</div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
            No posts found in this category.
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default BlogPage
