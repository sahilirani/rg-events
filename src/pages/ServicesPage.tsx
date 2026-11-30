import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Category {
  id: number; name: string; slug: string; description: string; type: string; sortOrder: number; coverImage?: string
}

// Each service: gradient (loads instantly) + matching Pexels photo (fades in when ready)
const FALLBACK_CATEGORIES: Category[] = [
  // ── VENUE ──────────────────────────────────────────────────────────────────
  { id: 21, name: 'Irani Convention Hall',       slug: 'convention-hall',  description: 'Our premium air-conditioned convention hall — perfect for grand weddings, receptions, corporate events and large celebrations up to 1000 guests.', type: 'venue',       sortOrder: 0,  coverImage: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  // ── TRADITIONAL ────────────────────────────────────────────────────────────
  { id: 1,  name: 'Wedding Decoration',         slug: 'wedding',          description: 'Elegant and timeless wedding decorations that transform your venue into a dream setting.', type: 'traditional', sortOrder: 1,  coverImage: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 2,  name: 'Reception Decoration',        slug: 'reception',        description: 'Stunning reception setups that create the perfect atmosphere for your celebration.', type: 'traditional', sortOrder: 2,  coverImage: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 3,  name: 'Engagement Ceremony',         slug: 'engagement',       description: 'Beautiful engagement ceremony decorations to mark your special beginning.', type: 'traditional', sortOrder: 3,  coverImage: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 4,  name: 'Anniversary Celebrations',    slug: 'anniversary',      description: 'Celebrate your milestones with beautiful anniversary decorations.', type: 'traditional', sortOrder: 4,  coverImage: 'https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 5,  name: 'Birthday Parties',            slug: 'birthday',         description: 'Fun and vibrant birthday party setups for all ages.', type: 'traditional', sortOrder: 5,  coverImage: 'https://images.pexels.com/photos/1543762/pexels-photo-1543762.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 6,  name: 'Haldi Ceremony',              slug: 'haldi',            description: 'Vibrant and colorful Haldi ceremony decorations with traditional touch.', type: 'traditional', sortOrder: 6,  coverImage: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 7,  name: 'Mehandi Ceremony',            slug: 'mehandi',          description: 'Elegant Mehandi ceremony decorations with floral and traditional elements.', type: 'traditional', sortOrder: 7,  coverImage: 'https://images.pexels.com/photos/2860800/pexels-photo-2860800.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 8,  name: 'Baby Shower',                 slug: 'baby-shower',      description: 'Adorable and heartwarming baby shower decorations for your little one.', type: 'traditional', sortOrder: 8,  coverImage: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 9,  name: 'Naming Ceremony',             slug: 'naming-ceremony',  description: 'Sacred and beautiful naming ceremony decorations with traditional elements.', type: 'traditional', sortOrder: 9,  coverImage: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 10, name: 'Housewarming Ceremony',       slug: 'housewarming',     description: 'Auspicious and beautiful housewarming ceremony decorations.', type: 'traditional', sortOrder: 10, coverImage: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  // ── EFFECTS ────────────────────────────────────────────────────────────────
  { id: 11, name: 'Fog Effects',                 slug: 'fog-effects',      description: 'Magical fog effects that create a dreamy atmosphere for your event.', type: 'effects',     sortOrder: 11, coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 12, name: 'Cold Pyro / Sparkle Effects', slug: 'sparkle-effects',  description: 'Spectacular cold pyro and sparkle effects for grand entrances and celebrations.', type: 'effects',     sortOrder: 12, coverImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 13, name: 'Bubble Effects',              slug: 'bubble-effects',   description: 'Enchanting bubble effects that add a magical touch to any event.', type: 'effects',     sortOrder: 13, coverImage: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 14, name: 'Laser Light Shows',           slug: 'laser-shows',      description: 'Breathtaking laser light shows that transform any venue into a visual masterpiece.', type: 'effects',     sortOrder: 14, coverImage: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 15, name: 'Smoke Effects',               slug: 'smoke-effects',    description: 'Professional smoke effects for dramatic entrances and atmosphere creation.', type: 'effects',     sortOrder: 15, coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 16, name: 'Stage Lighting',              slug: 'stage-lighting',   description: 'Professional stage lighting setups that make your event shine.', type: 'effects',     sortOrder: 16, coverImage: 'https://images.pexels.com/photos/196652/pexels-photo-196652.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 17, name: 'LED Decoration',              slug: 'led-decoration',   description: 'Modern LED decoration setups that create stunning visual displays.', type: 'effects',     sortOrder: 17, coverImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 18, name: 'Grand Couple Entry',          slug: 'couple-entry',     description: 'Spectacular grand couple entry arrangements with special effects.', type: 'effects',     sortOrder: 18, coverImage: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 19, name: 'Special Entry Effects',       slug: 'special-entry',    description: 'Customized special entry effects for a memorable first impression.', type: 'effects',     sortOrder: 19, coverImage: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
  { id: 20, name: 'Dance Floor Effects',         slug: 'dance-floor',      description: 'Dynamic dance floor effects that keep the energy high all night long.', type: 'effects',     sortOrder: 20, coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&dpr=1' },
]

// Gradient that shows INSTANTLY while photo loads
const GRADIENTS: Record<string, string> = {
  'convention-hall': 'linear-gradient(135deg,#1a0533 0%,#3d1066 100%)',
  'wedding':         'linear-gradient(135deg,#2d0a2e 0%,#7b1fa2 100%)',
  'reception':       'linear-gradient(135deg,#0d1a2d 0%,#1565c0 100%)',
  'engagement':      'linear-gradient(135deg,#2d1a00 0%,#e65100 100%)',
  'anniversary':     'linear-gradient(135deg,#0d2d1a 0%,#2e7d32 100%)',
  'birthday':        'linear-gradient(135deg,#2d001a 0%,#c62828 100%)',
  'haldi':           'linear-gradient(135deg,#2d1f00 0%,#f57f17 100%)',
  'mehandi':         'linear-gradient(135deg,#0d2d0d 0%,#388e3c 100%)',
  'baby-shower':     'linear-gradient(135deg,#1a0033 0%,#6a1b9a 100%)',
  'naming-ceremony': 'linear-gradient(135deg,#001a33 0%,#0288d1 100%)',
  'housewarming':    'linear-gradient(135deg,#1a0a00 0%,#bf360c 100%)',
  'fog-effects':     'linear-gradient(135deg,#0d1117 0%,#1c3a5e 100%)',
  'sparkle-effects': 'linear-gradient(135deg,#1a1500 0%,#b8860b 100%)',
  'bubble-effects':  'linear-gradient(135deg,#001a2d 0%,#01579b 100%)',
  'laser-shows':     'linear-gradient(135deg,#1a002d 0%,#4a148c 100%)',
  'smoke-effects':   'linear-gradient(135deg,#111111 0%,#37474f 100%)',
  'stage-lighting':  'linear-gradient(135deg,#2d1500 0%,#e64a19 100%)',
  'led-decoration':  'linear-gradient(135deg,#002d2d 0%,#006064 100%)',
  'couple-entry':    'linear-gradient(135deg,#2d0d1a 0%,#880e4f 100%)',
  'special-entry':   'linear-gradient(135deg,#1a0d2d 0%,#4527a0 100%)',
  'dance-floor':     'linear-gradient(135deg,#000d2d 0%,#283593 100%)',
}

const ICONS: Record<string, string> = {
  'convention-hall': '🏛️', 'wedding': '💍', 'reception': '🌹', 'engagement': '💎',
  'anniversary': '🥂', 'birthday': '🎂', 'haldi': '🌼', 'mehandi': '🌿',
  'baby-shower': '👶', 'naming-ceremony': '🕊️', 'housewarming': '🏠',
  'fog-effects': '🌫️', 'sparkle-effects': '✨', 'bubble-effects': '🫧',
  'laser-shows': '🎆', 'smoke-effects': '💨', 'stage-lighting': '🎭',
  'led-decoration': '💡', 'couple-entry': '👫', 'special-entry': '🎊', 'dance-floor': '🪩',
}

export default function ServicesPage() {
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES)

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => { if (Array.isArray(data) && data.length > 0) setCategories(data) })
      .catch(() => {})
  }, [])

  const venue       = categories.filter(c => c.type === 'venue')
  const traditional = categories.filter(c => c.type === 'traditional').sort((a, b) => a.sortOrder - b.sortOrder)
  const effects     = categories.filter(c => c.type === 'effects').sort((a, b) => a.sortOrder - b.sortOrder)

  const Section = ({ title, items, featured }: { title: string; items: Category[]; featured?: boolean }) => (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
        <h2 className="font-serif text-3xl font-bold text-gold-500">{title}</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
      </div>
      <div className={featured
        ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'}>
        {items.map(cat => <ServiceCard key={cat.id} cat={cat} featured={featured} />)}
      </div>
    </div>
  )

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      <div className="text-center py-20 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 70%)' }}>
        <h1 className="section-title mb-4">Our Services</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
          From traditional ceremonies to spectacular special effects, we offer a complete range of event management and decoration services.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {venue.length > 0 && <Section title="Our Venue" items={venue} featured />}
        <Section title="Traditional Events" items={traditional} />
        <Section title="Special Effects & Entertainment" items={effects} />
      </div>
    </div>
  )
}

function ServiceCard({ cat, featured = false }: { cat: Category; featured?: boolean }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const gradient = GRADIENTS[cat.slug] || 'linear-gradient(135deg,#1a1a1a,#2d2d2d)'
  const icon = ICONS[cat.slug] || '🎪'

  return (
    <div className={`card-luxury flex flex-col hover:-translate-y-2 transition-all duration-300 group ${featured ? 'md:flex-row' : ''}`}>
      {/* Image area — gradient shows INSTANTLY, photo fades in */}
      <div
        className={`relative overflow-hidden flex-shrink-0 ${featured ? 'md:w-1/2 h-56 md:h-auto' : 'h-44'}`}
        style={{ background: gradient }}
      >
        {/* Photo fades in when loaded */}
        {cat.coverImage && (
          <img
            src={cat.coverImage}
            alt={cat.name}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => {/* keep gradient */}}
          />
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {/* Icon always visible */}
        <span className="absolute bottom-3 left-3 text-3xl drop-shadow-lg">{icon}</span>
        {featured && (
          <span className="absolute top-3 left-3 bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full tracking-wide">★ FEATURED VENUE</span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className={`font-serif font-bold text-gold-400 mb-2 group-hover:text-gold-300 transition-colors leading-snug ${featured ? 'text-2xl' : 'text-lg'}`}>
          {cat.name}
        </h3>
        <p className="text-white/60 text-sm mb-5 flex-1 leading-relaxed">{cat.description}</p>
        <div className="flex gap-2 flex-wrap">
          <Link to={`/gallery/${cat.slug}?tab=photos`} className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all">
            📷 Gallery
          </Link>
          <Link to={`/gallery/${cat.slug}?tab=videos`} className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all">
            🎬 Videos
          </Link>
          <Link to={`/contact?event=${encodeURIComponent(cat.name)}`} className="w-full text-center bg-gold-500 text-black text-xs font-semibold py-2 px-3 rounded-lg hover:bg-gold-400 transition-all mt-1">
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  )
}
