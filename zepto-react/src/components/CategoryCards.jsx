import { Link } from 'react-router-dom'

const categories = [
  { name: 'Fruits & Vegetables', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuKz17Ic6cfo4cd4-BO1Xoqh_7PbwQSlIDdoqU2P109A&s=10', path: '/category/fresh' },
  { name: 'Dairy, Bread & Eggs', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbYCXjLIgdde1Kn4MjdGOjFUEXwnaLpAHhhyesng7Lwg&s=10', path: '/category/dairy' },
  { name: 'Atta, Rice, Oil & Dals', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2gAh_zcek4GjBUxqRd32Gq_6wutO-zQNOwaJONPnkEg&s=10', path: '/category/staples' },
  { name: 'Meat, Fish & Eggs', img: 'https://thumbs.dreamstime.com/z/fresh-raw-meat-fish-eggs-spices-assortment-cuts-sausages-arranged-white-parchment-paper-perfect-cooking-377320221.jpg', path: '/category/meat' },
  { name: 'Masala & Dry Fruits', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyJXrXuTDO1WVT-trojLQ561m1AYRWQv-oIsdIaceFjQ&s=10', path: '/category/masala' },
  { name: 'Breakfast & Sauces', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMZm1jrv81a-7Ub40CajRtLmPZyBDX_oxDHcBTH5byXA&s=10', path: '/category/breakfast' },
  { name: 'Packaged Food', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRR4PKuDhQzvqPHB7Ji1BAcsgTF-5_en6RFMS8-tt1NQ&s=10', path: '/category/packaged' },
  { name: 'Zepto Cafe', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY32QZ9IaA33tMOBTOqYZsOfAfWrzZ3EaDeXmDGFjZkQ&s=10', path: '/category/cafe' },
  { name: 'Tea, Coffee & More', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWo5-NZEkhG-AMb5hz9kulQQft54bpGQJpDEnV1WzzHA&s=10', path: '/category/tea' },
  { name: 'Ice Creams & More', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCzjxoib6ZB5YgGMPo9MHWRq9RetPuduZ6v4SWwzIRwg&s=10', path: '/category/icecream' },
  { name: 'Frozen Food', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XmbP3TtR5o6z-3qkKv5mujezS02OA9BGMe1HuybLAA&s=10', path: '/category/frozen' },
]

function CategoryCards() {
  return (
    <div className="category-wrapper">
      {categories.map(cat => (
        <Link to={cat.path} className="category-card" key={cat.name} style={{ textDecoration: 'none' }}>
          <img src={cat.img} alt={cat.name} />
          <h3>{cat.name}</h3>
        </Link>
      ))}
    </div>
  )
}

export default CategoryCards
