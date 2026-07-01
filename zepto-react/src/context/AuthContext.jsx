import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'
import { addressService } from '../services/addressService'
import { orderService } from '../services/orderService'

const AuthContext = createContext()

const getInitialToken = () => {
  try {
    return localStorage.getItem('zeptoToken') || null
  } catch {
    return null
  }
}

const getInitialUser = () => {
  try {
    const saved = localStorage.getItem('zeptoUser')
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem('zeptoDarkMode')
    return saved ? JSON.parse(saved) : false
  } catch {
    return false
  }
}

const getLocalAddresses = () => {
  try {
    const saved = localStorage.getItem('zeptoAddresses')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const getLocalOrders = () => {
  try {
    const saved = localStorage.getItem('zeptoOrders')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser)
  const [token, setToken] = useState(getInitialToken)
  const [addresses, setAddresses] = useState(getLocalAddresses)
  const [orders, setOrders] = useState(getLocalOrders)
  const [loading, setLoading] = useState(!!getInitialToken)
  const [darkMode, setDarkMode] = useState(getInitialDarkMode)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.setAttribute('data-theme', 'light')
    }
    localStorage.setItem('zeptoDarkMode', JSON.stringify(darkMode))
  }, [darkMode])

  useEffect(() => {
    if (token) {
      localStorage.setItem('zeptoToken', token)
    } else {
      localStorage.removeItem('zeptoToken')
    }
  }, [token])

  useEffect(() => {
    if (user) {
      localStorage.setItem('zeptoUser', JSON.stringify(user))
    } else {
      localStorage.removeItem('zeptoUser')
    }
  }, [user])

  useEffect(() => {
    localStorage.setItem('zeptoAddresses', JSON.stringify(addresses))
  }, [addresses])

  useEffect(() => {
    localStorage.setItem('zeptoOrders', JSON.stringify(orders))
  }, [orders])

  const loadProfile = useCallback(async () => {
    try {
      const profile = await authService.getProfile()
      setUser(profile)
      return profile
    } catch {
      setToken(null)
      setUser(null)
      return null
    }
  }, [])

  useEffect(() => {
    if (token) {
      loadProfile().finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [token, loadProfile])

  const loadAddresses = useCallback(async () => {
    if (!token) return
    try {
      const data = await addressService.getAddresses()
      setAddresses(data)
    } catch {
      // keep localStorage fallback data already in state
    }
  }, [token])

  const loadOrders = useCallback(async () => {
    if (!token) return
    try {
      const data = await orderService.getUserOrders()
      setOrders(data)
    } catch {
      // keep localStorage fallback data already in state
    }
  }, [token])

  useEffect(() => {
    if (token && user) {
      loadAddresses()
      loadOrders()
    }
  }, [token, user, loadAddresses, loadOrders])

  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password)
      setToken(data.token)
      setUser(data)
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Invalid email or password' }
    }
  }

  const signup = async (name, email, password) => {
    try {
      const data = await authService.register(name, email, password)
      setToken(data.token)
      setUser(data)
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' }
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    setAddresses([])
    setOrders([])
    localStorage.removeItem('zeptoToken')
    localStorage.removeItem('zeptoUser')
    localStorage.removeItem('zeptoAddresses')
    localStorage.removeItem('zeptoOrders')
  }

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }))
  }

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  const addAddress = async (address) => {
    const newAddr = { _id: Date.now().toString(), ...address }
    setAddresses(prev => [...prev, newAddr])
    if (token) {
      try {
        const serverAddr = await addressService.addAddress(address)
        setAddresses(prev => prev.map(a => a._id === newAddr._id ? serverAddr : a))
        return serverAddr
      } catch {
        // local address already added, just keep it
        return newAddr
      }
    }
    return newAddr
  }

  const deleteAddress = async (id) => {
    setAddresses(prev => {
      const updated = prev.filter(a => (a._id || a.id) !== id)
      return updated
    })
    if (token) {
      try {
        await addressService.deleteAddress(id)
      } catch {
        // already removed from local state
      }
    }
  }

  const addOrder = (order) => {
    const newOrder = {
      _id: 'ORD' + Date.now(),
      ...order,
      status: 'Placed',
      createdAt: new Date().toISOString()
    }
    setOrders(prev => [newOrder, ...prev])
    return newOrder
  }

  const refreshOrders = async () => {
    await loadOrders()
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loading,
      token,
      addresses,
      orders,
      darkMode,
      toggleDarkMode,
      login,
      signup,
      logout,
      updateProfile,
      addAddress,
      deleteAddress,
      addOrder,
      refreshOrders,
      loadAddresses,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
