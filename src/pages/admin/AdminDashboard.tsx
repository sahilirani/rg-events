import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface Stats {
  totalCategories: number; totalPhotos: number; totalVideos: number; totalEnquiries: number; newEnquiries: number;
  recentEnquiries: any[]; recentMedia: any[]
}

export default function AdminDashboard() {
  const { admin, logout, token } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats).catch(() => {})
  }, [token])

  const handleLogout = () => { logout(); navigate('/admin/login') }

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-gold-500/20 flex flex-col">
        <div className="p-6 border-b border-gold-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center">
              <span className="text-black font-bold text-sm font-serif">RG</span>
            </div>
            <div>
              <div className="text-gold-500 font-serif font-bold">RG Events</div>
              <div className="text-white/40 text-xs">Admin Panel</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { icon: '📊', label: 'Dashboard', href: '/admin' },
            { icon: '🖼️', label: 'Manage Gallery', href: '/admin/gallery' },
            { icon: '📋', label: 'Enquiries', href: '/admin/enquiries' },
            { icon: '⚙️', label: 'Settings', href: '/admin/settings' },
            { icon: '🌐', label: 'View Website', href: '/', external: true },
          ].map(item => (
            item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm">
                <span>{item.icon}</span>{item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/60 hover:text-gold-500 hover:bg-gold-500/5 transition-all text-sm">
                <span>{item.icon}</span>{item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="p-4 border-t border-gold-500/20">
          <div className="text-white/60 text-xs mb-2">Logged in as: <span className="text-gold-500">{admin?.name}</span></div>
          <button onClick={handleLogout} className="w-full text-left px-4 py-2 rounded-lg text-red-400 hover:bg-red-900/20 transition-all text-sm flex items-center gap-2">
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-white/40 mt-1">Welcome back, {admin?.name}!</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
            {[
              { icon: '📂', label: 'Categories', value: stats?.totalCategories ?? '-', color: 'from-blue-900/40 to-blue-800/20', border: 'border-blue-500/30' },
              { icon: '📷', label: 'Photos', value: stats?.totalPhotos ?? '-', color: 'from-purple-900/40 to-purple-800/20', border: 'border-purple-500/30' },
              { icon: '🎬', label: 'Videos', value: stats?.totalVideos ?? '-', color: 'from-pink-900/40 to-pink-800/20', border: 'border-pink-500/30' },
              { icon: '📋', label: 'Enquiries', value: stats?.totalEnquiries ?? '-', color: 'from-green-900/40 to-green-800/20', border: 'border-green-500/30' },
              { icon: '🆕', label: 'New Enquiries', value: stats?.newEnquiries ?? '-', color: 'from-gold-900/40 to-gold-800/20', border: 'border-gold-500/30' },
            ].map(stat => (
              <div key={stat.label} className={`bg-gradient-to-br ${stat.color} border ${stat.border} rounded-2xl p-5`}>
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            <Link to="/admin/gallery" className="card-luxury p-6 hover:-translate-y-1 transition-all text-center group">
              <div className="text-4xl mb-3">🖼️</div>
              <h3 className="font-serif text-lg font-bold text-gold-400 group-hover:text-gold-300">Manage Gallery</h3>
              <p className="text-white/50 text-sm mt-1">Upload & manage photos and videos</p>
            </Link>
            <Link to="/admin/enquiries" className="card-luxury p-6 hover:-translate-y-1 transition-all text-center group">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="font-serif text-lg font-bold text-gold-400 group-hover:text-gold-300">View Enquiries</h3>
              {(stats?.newEnquiries ?? 0) > 0 && <span className="inline-block bg-red-500 text-white text-xs px-2 py-0.5 rounded-full mb-1">{stats?.newEnquiries} New</span>}
              <p className="text-white/50 text-sm mt-1">Manage customer bookings</p>
            </Link>
            <Link to="/admin/settings" className="card-luxury p-6 hover:-translate-y-1 transition-all text-center group">
              <div className="text-4xl mb-3">⚙️</div>
              <h3 className="font-serif text-lg font-bold text-gold-400 group-hover:text-gold-300">Site Settings</h3>
              <p className="text-white/50 text-sm mt-1">Update contact & website info</p>
            </Link>
          </div>

          {/* Recent Enquiries */}
          {(stats?.recentEnquiries?.length ?? 0) > 0 && (
            <div className="card-luxury p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-xl font-bold text-gold-500">Recent Enquiries</h3>
                <Link to="/admin/enquiries" className="text-gold-500/70 hover:text-gold-500 text-sm">View All →</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-white/40 font-medium py-2">Name</th>
                      <th className="text-left text-white/40 font-medium py-2">Event</th>
                      <th className="text-left text-white/40 font-medium py-2">Phone</th>
                      <th className="text-left text-white/40 font-medium py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats?.recentEnquiries.map((enq: any) => (
                      <tr key={enq.id} className="border-b border-white/5">
                        <td className="py-3 text-white">{enq.customerName}</td>
                        <td className="py-3 text-white/70">{enq.eventType}</td>
                        <td className="py-3 text-white/70">{enq.mobileNumber}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${enq.status === 'new' ? 'bg-green-900/40 text-green-400' : 'bg-zinc-800 text-white/50'}`}>
                            {enq.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recent Media */}
          {(stats?.recentMedia?.length ?? 0) > 0 && (
            <div className="card-luxury p-6">
              <h3 className="font-serif text-xl font-bold text-gold-500 mb-4">Recent Uploads</h3>
              <div className="grid grid-cols-5 gap-3">
                {stats?.recentMedia.slice(0, 10).map((media: any) => (
                  <div key={media.id} className="relative rounded-lg overflow-hidden aspect-square bg-zinc-900">
                    {media.type === 'photo' ? (
                      <img src={media.url} alt={media.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-3xl">🎬</span>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white/60 text-xs p-1 truncate">{media.categoryName}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
