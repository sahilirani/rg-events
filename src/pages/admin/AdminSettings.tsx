import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AdminSettings() {
  const { token } = useAuth()
  const [settings, setSettings] = useState({ phone: '', whatsapp: '', email: '', location: '', instagram: '', maps_embed: '' })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(setSettings)
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true); setMsg('')
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(settings),
    })
    setSaving(false)
    setMsg(res.ok ? '✅ Settings saved successfully!' : '❌ Failed to save settings.')
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <div className="w-64 bg-black border-r border-gold-500/20 p-4">
        <Link to="/admin" className="text-gold-500/70 hover:text-gold-500 text-sm block mb-6">← Dashboard</Link>
        <h2 className="font-serif font-bold text-gold-500">Site Settings</h2>
        <p className="text-white/40 text-xs mt-1">Update contact information</p>
      </div>
      <div className="flex-1 p-8 max-w-3xl">
        <h1 className="font-serif text-3xl font-bold text-white mb-8">Site Settings</h1>
        <form onSubmit={handleSave} className="card-luxury p-8 space-y-6">
          {[
            { key: 'phone', label: 'Phone Number', placeholder: '+91 XXXXXXXXXX', type: 'tel' },
            { key: 'whatsapp', label: 'WhatsApp Number', placeholder: '+91 XXXXXXXXXX', type: 'tel' },
            { key: 'email', label: 'Email Address', placeholder: 'rgevents@gmail.com', type: 'email' },
            { key: 'location', label: 'Location / Address', placeholder: 'City, State, India', type: 'text' },
            { key: 'instagram', label: 'Instagram URL', placeholder: 'https://instagram.com/rgevents', type: 'url' },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-gold-500/80 text-sm font-medium mb-1.5">{field.label}</label>
              <input type={field.type} value={(settings as any)[field.key]}
                onChange={e => setSettings(prev => ({ ...prev, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
                className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors" />
            </div>
          ))}
          <div>
            <label className="block text-gold-500/80 text-sm font-medium mb-1.5">Google Maps Embed URL</label>
            <textarea value={settings.maps_embed}
              onChange={e => setSettings(prev => ({ ...prev, maps_embed: e.target.value }))}
              placeholder="Paste your Google Maps embed iframe src URL here..."
              rows={3}
              className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors resize-none" />
            <p className="text-white/30 text-xs mt-1">Go to Google Maps → Share → Embed a map → Copy the src URL from the iframe code</p>
          </div>
          {msg && <p className={`text-sm font-medium ${msg.startsWith('✅') ? 'text-green-400' : 'text-red-400'}`}>{msg}</p>}
          <button type="submit" disabled={saving} className="btn-gold disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  )
}
