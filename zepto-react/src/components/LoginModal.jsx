import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function LoginModal({ isOpen, onClose }) {
  const { login, signup } = useAuth()
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const resetAndClose = () => {
    setName('')
    setEmail('')
    setPassword('')
    setError('')
    setIsSignup(false)
    setLoading(false)
    onClose()
  }

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      if (isSignup) {
        if (!name.trim() || !email.trim() || !password.trim()) {
          setError('Please fill all fields')
          setLoading(false)
          return
        }
        const result = await signup(name.trim(), email.trim(), password)
        if (result.success) {
          resetAndClose()
        } else {
          setError(result.message)
        }
      } else {
        if (!email.trim() || !password.trim()) {
          setError('Please fill all fields')
          setLoading(false)
          return
        }
        const result = await login(email.trim(), password)
        if (result.success) {
          resetAndClose()
        } else {
          setError(result.message)
        }
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !loading) handleSubmit()
  }

  return (
    <div className="modal-overlay show" onClick={(e) => { if (e.target === e.currentTarget) resetAndClose() }}>
      <div className="modal">
        <button className="modal-close" onClick={resetAndClose}>&times;</button>
        <h2>{isSignup ? 'Create Account' : 'Login'}</h2>

        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        )}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />

        {error && <p style={{ color: '#e53e3e', fontSize: '13px', marginBottom: '12px', textAlign: 'center' }}>{error}</p>}

        <button className="modal-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Login')}
        </button>

        <p className="modal-toggle">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); setError(''); setIsSignup(!isSignup) }}>
            {isSignup ? 'Login' : 'Sign up'}
          </a>
        </p>
      </div>
    </div>
  )
}

export default LoginModal
