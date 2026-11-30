import { Link } from 'react-router-dom'

const GALLERY_CATEGORIES = [
  { id: 21, name: 'Irani Convention Hall',       slug: 'convention-hall',  icon: '🏛️', type: 'venue' },
  { id: 1,  name: 'Wedding Decoration',         slug: 'wedding',           icon: '💍', type: 'traditional' },
  { id: 2,  name: 'Reception Decoration',        slug: 'reception',         icon: '🌹', type: 'traditional' },
  { id: 3,  name: 'Engagement Ceremony',         slug: 'engagement',        icon: '💎', type: 'traditional' },
  { id: 4,  name: 'Anniversary Celebrations',    slug: 'anniversary',       icon: '🥂', type: 'traditional' },
  { id: 5,  name: 'Birthday Parties',            slug: 'birthday',          icon: '🎂', type: 'traditional' },
  { id: 6,  name: 'Haldi Ceremony',              slug: 'haldi',             icon: '🌼', type: 'traditional' },
  { id: 7,  name: 'Mehandi Ceremony',            slug: 'mehandi',           icon: '🌿', type: 'traditional' },
  { id: 8,  name: 'Baby Shower',                 slug: 'baby-shower',       icon: '👶', type: 'traditional' },
  { id: 9,  name: 'Naming Ceremony',             slug: 'naming-ceremony',   icon: '🕊️', type: 'traditional' },
  { id: 10, name: 'Housewarming Ceremony',       slug: 'housewarming',      icon: '🏠', type: 'traditional' },
  { id: 11, name: 'Fog Effects',                 slug: 'fog-effects',       icon: '🌫️', type: 'effects' },
  { id: 12, name: 'Cold Pyro / Sparkle Effects', slug: 'sparkle-effects',   icon: '✨', type: 'effects' },
  { id: 13, name: 'Bubble Effects',              slug: 'bubble-effects',    icon: '🫧', type: 'effects' },
  { id: 14, name: 'Laser Light Shows',           slug: 'laser-shows',       icon: '🎆', type: 'effects' },
  { id: 15, name: 'Smoke Effects',               slug: 'smoke-effects',     icon: '💨', type: 'effects' },
  { id: 16, name: 'Stage Lighting',              slug: 'stage-lighting',    icon: '🎭', type: 'effects' },
  { id: 17, name: 'LED Decoration',              slug: 'led-decoration',    icon: '💡', type: 'effects' },
  { id: 18, name: 'Grand Couple Entry',          slug: 'couple-entry',      icon: '👫', type: 'effects' },
  { id: 19, name: 'Special Entry Effects',       slug: 'special-entry',     icon: '🎊', type: 'effects' },
  { id: 20, name: 'Dance Floor Effects',         slug: 'dance-floor',       icon: '🪩', type: 'effects' },
]

export default function GalleryPage() {
  const venue      = GALLERY_CATEGORIES.filter(c => c.type === 'venue')
  const traditional = GALLERY_CATEGORIES.filter(c => c.type === 'traditional')
  const effects = GALLERY_CATEGORIES.filter(c => c.type === 'effects')

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      {/* Hero */}
      <div className="text-center py-20 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 70%)' }}>
        <h1 className="section-title mb-4">Our Gallery</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
          Browse our photo and video collections from each event category. Click any category to view the full gallery.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4">

        {/* Venue */}
        {venue.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
              <h2 className="font-serif text-3xl font-bold text-gold-500">Our Venue</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {venue.map(cat => <GalleryCard key={cat.id} cat={cat} />)}
            </div>
          </div>
        )}

        {/* Traditional Events */}
        <div className="mb-14">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
            <h2 className="font-serif text-3xl font-bold text-gold-500">Traditional Events</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {traditional.map(cat => <GalleryCard key={cat.id} cat={cat} />)}
          </div>
        </div>

        {/* Special Effects */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
            <h2 className="font-serif text-3xl font-bold text-gold-500">Special Effects & Entertainment</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {effects.map(cat => <GalleryCard key={cat.id} cat={cat} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

function GalleryCard({ cat }: { cat: typeof GALLERY_CATEGORIES[0] }) {
  return (
    <Link
      to={`/gallery/${cat.slug}`}
      className="card-luxury flex flex-col items-center justify-center p-6 text-center hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
    >
      <span className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
      <h3 className="font-serif font-bold text-gold-400 text-sm leading-snug group-hover:text-gold-300 transition-colors">{cat.name}</h3>
      <div className="flex gap-2 mt-3">
        <span className="text-xs text-white/40 border border-gold-500/20 rounded px-2 py-0.5">📷 Photos</span>
        <span className="text-xs text-white/40 border border-gold-500/20 rounded px-2 py-0.5">🎬 Videos</span>
      </div>
    </Link>
  )
}
