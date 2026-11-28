import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Category {
  id: number; name: string; slug: string; description: string; type: string; sortOrder: number
}

const SERVICE_ICONS: Record<string, string> = {
  'wedding': '💍', 'reception': '🌹', 'engagement': '💎', 'anniversary': '🥂', 'birthday': '🎂',
  'haldi': '🌼', 'mehandi': '🌿', 'baby-shower': '👶', 'naming-ceremony': '🕊️', 'housewarming': '🏠',
  'fog-effects': '🌫️', 'sparkle-effects': '✨', 'bubble-effects': '🫧', 'laser-shows': '🎆',
  'smoke-effects': '💨', 'stage-lighting': '🎭', 'led-decoration': '💡', 'couple-entry': '👫',
  'special-entry': '🎊', 'dance-floor': '🪩'
}

export default function ServicesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => { setCategories(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const traditional = categories.filter(c => c.type === 'traditional')
  const effects = categories.filter(c => c.type === 'effects')

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      {/* Hero */}
      <div className="text-center py-20 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 70%)' }}>
        <h1 className="section-title mb-4">Our Services</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
          From traditional ceremonies to spectacular special effects, we offer a complete range of event management and decoration services.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="text-center text-gold-500 py-20">Loading services...</div>
        ) : (
          <>
            {/* Traditional Events */}
            <div className="mb-16">
              <div className="flex items-center gap-4 mb-10">
                <div className="gold-divider w-12" style={{ margin: 0 }} />
                <h2 className="font-serif text-3xl font-bold text-gold-500">Traditional Events</h2>
                <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {traditional.map(cat => (
                  <ServiceCard key={cat.id} cat={cat} icon={SERVICE_ICONS[cat.slug] || '🎪'} />
                ))}
              </div>
            </div>

            {/* Special Effects */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="gold-divider w-12" style={{ margin: 0 }} />
                <h2 className="font-serif text-3xl font-bold text-gold-500">Special Effects & Entertainment</h2>
                <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {effects.map(cat => (
                  <ServiceCard key={cat.id} cat={cat} icon={SERVICE_ICONS[cat.slug] || '🎆'} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ServiceCard({ cat, icon }: { cat: Category; icon: string }) {
  return (
    <div className="card-luxury flex flex-col hover:-translate-y-2 transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-800 flex items-center justify-center">
        {(cat as any).coverImage ? (
          <img src={(cat as any).coverImage} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-2">{icon}</div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-serif font-bold text-gold-400 text-lg group-hover:text-gold-300 transition-colors">{cat.name}</h3>
        </div>
        <p className="text-white/60 text-sm mb-5 flex-1 leading-relaxed">{cat.description}</p>
        <div className="flex gap-2 flex-wrap">
          <Link to={`/gallery/${cat.slug}?tab=photos`}
            className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all">
            📷 Gallery
          </Link>
          <Link to={`/gallery/${cat.slug}?tab=videos`}
            className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all">
            🎬 Videos
          </Link>
          <Link to={`/contact?event=${cat.name}`}
            className="w-full text-center bg-gold-500 text-black text-xs font-semibold py-2 px-3 rounded-lg hover:bg-gold-400 transition-all mt-1">
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  )
}
