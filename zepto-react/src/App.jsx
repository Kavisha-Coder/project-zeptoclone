import { Routes, Route, useParams } from 'react-router-dom'
import { useState } from 'react'
import HomePage from './pages/HomePage'
import ProductDetailPage from './pages/ProductDetailPage'
import DashboardPage from './pages/DashboardPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import TrackOrderPage from './pages/TrackOrderPage'
import SearchResultsPage from './pages/SearchResultsPage'
import AboutPage from './pages/AboutPage'
import CareersPage from './pages/CareersPage'
import BlogPage from './pages/BlogPage'
import PressPage from './pages/PressPage'
import CategoryPage from './components/CategoryPage'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import LoginModal from './components/LoginModal'
import LocationModal from './components/LocationModal'
import { cafeData, homeData, toysData, freshData, electronicsData, mobileData, beautyData, fashionData, dairyData, staplesData, meatData, masalaData, breakfastData, packagedData, teaData, icecreamData, frozenData } from './data/categoryData'
import './styles/category.css'
import './styles/dashboard.css'

const categoryMap = {
  cafe: cafeData,
  home: homeData,
  toys: toysData,
  fresh: freshData,
  electronics: electronicsData,
  mobile: mobileData,
  beauty: beautyData,
  fashion: fashionData,
  dairy: dairyData,
  staples: staplesData,
  meat: meatData,
  masala: masalaData,
  breakfast: breakfastData,
  packaged: packagedData,
  tea: teaData,
  icecream: icecreamData,
  frozen: frozenData,
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [showLocation, setShowLocation] = useState(false)
  const [location, setLocation] = useState('Select Location')
  const [showCart, setShowCart] = useState(false)

  return (
    <>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onLoginClick={() => setShowLogin(true)}
              onLocationClick={() => setShowLocation(true)}
              onCartClick={() => setShowCart(true)}
              location={location}
            />
            <HomePage searchQuery={searchQuery} />
          </>
        } />
        <Route path="/product/:id" element={
          <>
            <Navbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onLoginClick={() => setShowLogin(true)}
              onLocationClick={() => setShowLocation(true)}
              onCartClick={() => setShowCart(true)}
              location={location}
            />
            <ProductDetailPage />
          </>
        } />
        <Route path="/category/:slug" element={
          <CategoryPageWrapper categoryMap={categoryMap} onCartClick={() => setShowCart(true)} />
        } />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/:orderId" element={<OrderConfirmationPage />} />
        <Route path="/order/:orderId/track" element={<TrackOrderPage />} />
        <Route path="/search" element={
          <SearchResultsPage searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        } />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/press" element={<PressPage />} />
      </Routes>
      <CartDrawer isOpen={showCart} onClose={() => setShowCart(false)} />
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <LocationModal
        isOpen={showLocation}
        onClose={() => setShowLocation(false)}
        onSelect={(loc) => { setLocation(loc); setShowLocation(false) }}
      />
    </>
  )
}

function CategoryPageWrapper({ categoryMap, onCartClick }) {
  const { slug } = useParams()
  const data = categoryMap[slug]
  const [searchQuery, setSearchQuery] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [showLocation, setShowLocation] = useState(false)
  const [location, setLocation] = useState('Select Location')
  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onLoginClick={() => setShowLogin(true)}
        onLocationClick={() => setShowLocation(true)}
        onCartClick={onCartClick}
        location={location}
      />
      <CategoryPage data={data} />
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <LocationModal
        isOpen={showLocation}
        onClose={() => setShowLocation(false)}
        onSelect={(loc) => { setLocation(loc); setShowLocation(false) }}
      />
    </>
  )
}

export default App
