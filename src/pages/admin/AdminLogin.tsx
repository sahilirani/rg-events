import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (res.ok) {
        login(data.token, data.admin)
        navigate('/admin')
      } else {
        setError(data.error || 'Login failed')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4"
      style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.08) 0%, #000 70%)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center mx-auto mb-4 shadow-2xl">
            <span className="text-black font-bold text-2xl font-serif">RG</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-gold-500">RG Events</h1>
          <p className="text-white/40 text-sm mt-1">Admin Dashboard</p>
        </div>

        <div className="card-luxury p-8">
          <h2 className="font-serif text-2xl font-bold text-white mb-6 text-center">Admin Login</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gold-500/80 text-sm font-medium mb-1.5">Email Address</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@rgevents.com"
                className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors" />
            </div>
            <div>
              <label className="block text-gold-500/80 text-sm font-medium mb-1.5">Password</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors" />
            </div>
            {error && <p className="text-red-400 text-sm bg-red-900/20 border border-red-500/30 rounded-lg px-4 py-2">{error}</p>}
            <button type="submit" disabled={loading} className="btn-gold w-full disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">Default: admin@rgevents.com / RGEvents@2024</p>
      </div>
    </div>
  )
}
