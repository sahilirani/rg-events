import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface Enquiry {
  id: number; customerName: string; mobileNumber: string; email: string; eventType: string;
  eventDate: string; eventLocation: string; expectedBudget: string; additionalRequirements: string;
  status: string; createdAt: string
}

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-green-900/40 text-green-400 border-green-500/30',
  contacted: 'bg-blue-900/40 text-blue-400 border-blue-500/30',
  confirmed: 'bg-gold-900/40 text-gold-400 border-gold-500/30',
  completed: 'bg-zinc-800 text-white/50 border-white/10',
}

export default function AdminEnquiries() {
  const { token } = useAuth()
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [selected, setSelected] = useState<Enquiry | null>(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetch('/api/enquiries', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setEnquiries)
  }, [token])

  const updateStatus = async (id: number, status: string) => {
    await fetch(`/api/enquiries/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    })
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e))
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null)
  }

  const deleteEnquiry = async (id: number) => {
    if (!confirm('Delete this enquiry?')) return
    await fetch(`/api/enquiries/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    setEnquiries(prev => prev.filter(e => e.id !== id))
    if (selected?.id === id) setSelected(null)
  }

  const filtered = filter === 'all' ? enquiries : enquiries.filter(e => e.status === filter)

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar nav */}
      <div className="w-64 bg-black border-r border-gold-500/20 p-4">
        <Link to="/admin" className="text-gold-500/70 hover:text-gold-500 text-sm block mb-6">← Dashboard</Link>
        <h2 className="font-serif font-bold text-gold-500 mb-1">Enquiries</h2>
        <p className="text-white/40 text-xs mb-4">Customer bookings</p>
        <div className="space-y-1">
          {['all', 'new', 'contacted', 'confirmed', 'completed'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all capitalize ${filter === s ? 'bg-gold-500/15 text-gold-500' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
              {s === 'all' ? 'All Enquiries' : s}
              <span className="ml-1 text-white/30 text-xs">({s === 'all' ? enquiries.length : enquiries.filter(e => e.status === s).length})</span>
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <h1 className="font-serif text-2xl font-bold text-white mb-6">Customer Enquiries ({filtered.length})</h1>
          <div className="space-y-3">
            {filtered.map(enq => (
              <div key={enq.id} onClick={() => setSelected(enq)}
                className={`card-luxury p-5 cursor-pointer hover:border-gold-500/50 transition-all ${selected?.id === enq.id ? 'border-gold-500/60' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-white">{enq.customerName}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[enq.status]}`}>{enq.status}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-white/50">
                      <span>📞 {enq.mobileNumber}</span>
                      <span>🎪 {enq.eventType}</span>
                      {enq.eventDate && <span>📅 {enq.eventDate}</span>}
                    </div>
                  </div>
                  <div className="text-white/30 text-xs">{new Date(enq.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-16 text-white/40">
                <div className="text-5xl mb-3">📋</div>
                <p>No enquiries found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="w-96 bg-black border-l border-gold-500/20 overflow-auto">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <h2 className="font-serif text-xl font-bold text-white">Enquiry Details</h2>
              <button onClick={() => setSelected(null)} className="text-white/40 hover:text-white">✕</button>
            </div>

            <div className="space-y-4 mb-6">
              {[
                ['Customer', selected.customerName],
                ['Phone', selected.mobileNumber],
                ['Email', selected.email],
                ['Event Type', selected.eventType],
                ['Event Date', selected.eventDate],
                ['Location', selected.eventLocation],
                ['Budget', selected.expectedBudget],
              ].filter(([,v]) => v).map(([label, value]) => (
                <div key={label}>
                  <div className="text-gold-500/60 text-xs uppercase tracking-wider mb-0.5">{label}</div>
                  <div className="text-white text-sm">{value}</div>
                </div>
              ))}
              {selected.additionalRequirements && (
                <div>
                  <div className="text-gold-500/60 text-xs uppercase tracking-wider mb-0.5">Requirements</div>
                  <div className="text-white/80 text-sm leading-relaxed">{selected.additionalRequirements}</div>
                </div>
              )}
            </div>

            <div className="mb-6">
              <div className="text-gold-500/60 text-xs uppercase tracking-wider mb-2">Update Status</div>
              <div className="grid grid-cols-2 gap-2">
                {['new', 'contacted', 'confirmed', 'completed'].map(s => (
                  <button key={s} onClick={() => updateStatus(selected.id, s)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium transition-all capitalize border ${selected.status === s ? STATUS_COLORS[s] : 'border-white/10 text-white/40 hover:border-white/30'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <a href={`https://wa.me/${selected.mobileNumber.replace(/\D/g,'')}?text=Hello%20${selected.customerName}!%20We%20received%20your%20enquiry%20for%20${selected.eventType}.`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm text-black"
                style={{ backgroundColor: '#25D366' }}>
                💬 WhatsApp
              </a>
              {selected.email && (
                <a href={`mailto:${selected.email}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition-all">
                  ✉️ Email
                </a>
              )}
              <button onClick={() => deleteEnquiry(selected.id)}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm border border-red-500/40 text-red-400 hover:bg-red-900/20 transition-all">
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
