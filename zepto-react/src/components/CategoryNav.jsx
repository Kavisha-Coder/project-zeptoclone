import { useState } from 'react'
import { Link } from 'react-router-dom'

const navItems = [
  { icon: 'ri-shopping-bag-line', label: 'All', path: '/' },
  { icon: 'ri-cup-line', label: 'Cafe', path: '/category/cafe' },
  { icon: 'ri-home-4-line', label: 'Home', path: '/category/home' },
  { icon: 'ri-teddy-bear-line', label: 'Toys', path: '/category/toys' },
  { icon: 'ri-apple-line', label: 'Fresh', path: '/category/fresh' },
  { icon: 'ri-headphone-line', label: 'Electronics', path: '/category/electronics' },
  { icon: 'ri-smartphone-line', label: 'Mobiles', path: '/category/mobile' },
  { icon: 'ri-scissors-cut-line', label: 'Beauty', path: '/category/beauty' },
  { icon: 'ri-t-shirt-line', label: 'Fashion', path: '/category/fashion' },
]

function CategoryNav() {
  const [active, setActive] = useState('All')

  return (
    <div className="category-nav">
      {navItems.map(item => (
        <Link
          key={item.label}
          to={item.path}
          className={`nav-item ${active === item.label ? 'active' : ''}`}
          onClick={() => setActive(item.label)}
        >
          <i className={item.icon}></i>
          <span>{item.label}</span>
        </Link>
      ))}
    </div>
  )
}

export default CategoryNav
