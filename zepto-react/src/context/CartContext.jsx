import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { cartService } from '../services/cartService'
import { useAuth } from './AuthContext'

const CartContext = createContext()

const getInitialCart = () => {
  try {
    const saved = localStorage.getItem('zeptoCart')
    if (!saved) return []
    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed)) return parsed
    if (parsed && Array.isArray(parsed.items)) return parsed.items
    return []
  } catch {
    return []
  }
}

function mapCartItem(item) {
  if (item.product && typeof item.product === 'object' && item.product._id) {
    return {
      id: item.product._id,
      name: item.product.name,
      price: item.product.price,
      image: item.product.images?.[0] || '',
      weight: item.product.quantityUnit || '',
      qty: item.quantity,
    }
  }
  return {
    id: item.id || item._id,
    name: item.name,
    price: item.price,
    image: item.image,
    weight: item.weight,
    qty: item.qty || item.quantity,
  }
}

export function CartProvider({ children }) {
  const { token } = useAuth()
  const [items, setItems] = useState(getInitialCart)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('zeptoCart', JSON.stringify(items))
  }, [items])

  const syncLocalCartToServer = useCallback(async () => {
    if (!token) return
    const localItems = getInitialCart()
    if (localItems.length === 0) return
    try {
      for (const item of localItems) {
        await cartService.addToCart(item.id, item.qty)
      }
      const cart = await cartService.getCart()
      setItems(cart.items.map(mapCartItem))
      localStorage.removeItem('zeptoCart')
    } catch {
      // ignore sync errors
    }
  }, [token])

  useEffect(() => {
    if (token) {
      loadCart().then(() => syncLocalCartToServer())
    }
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadCart = async () => {
    if (!token) return
    try {
      setLoading(true)
      const cart = await cartService.getCart()
      setItems(cart.items.map(mapCartItem))
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  const addItem = async (product) => {
    if (token) {
      try {
        const cart = await cartService.addToCart(product.id, 1)
        setItems(cart.items.map(mapCartItem))
        return
      } catch {
        // backend failed, fall through to localStorage
      }
    }
    setItems(prev => {
      const arr = Array.isArray(prev) ? prev : []
      const existing = arr.find(item => item.id === product.id)
      if (existing) {
        return arr.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...arr, { ...product, qty: 1 }]
    })
  }

  const removeItem = async (id) => {
    if (token) {
      try {
        const cart = await cartService.removeFromCart(id)
        setItems(cart.items.map(mapCartItem))
        return
      } catch {
        // backend failed, fall through to localStorage
      }
    }
    setItems(prev => {
      const arr = Array.isArray(prev) ? prev : []
      return arr.filter(item => item.id !== id)
    })
  }

  const updateQty = async (id, delta) => {
    const arr = Array.isArray(items) ? items : []
    const item = arr.find(i => i.id === id)
    if (!item) return
    const newQty = item.qty + delta
    if (newQty <= 0) {
      return removeItem(id)
    }
    if (token) {
      try {
        const cart = await cartService.updateQuantity(id, newQty)
        setItems(cart.items.map(mapCartItem))
        return
      } catch {
        // backend failed, fall through to localStorage
      }
    }
    setItems(prev => {
      const a = Array.isArray(prev) ? prev : []
      return a.map(i => (i.id === id ? { ...i, qty: newQty } : i))
    })
  }

  const clearCart = async () => {
    if (token) {
      try {
        await cartService.clearCart()
      } catch {
        // ignore
      }
    }
    setItems([])
  }

  const safeItems = Array.isArray(items) ? items : []
  const getTotalCount = () => safeItems.reduce((sum, item) => sum + item.qty, 0)
  const getTotalPrice = () => safeItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const getItemQty = (id) => {
    const item = safeItems.find(i => i.id === id)
    return item ? item.qty : 0
  }

  return (
    <CartContext.Provider value={{
      items,
      loading,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      getTotalCount,
      getTotalPrice,
      getItemQty,
      loadCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
