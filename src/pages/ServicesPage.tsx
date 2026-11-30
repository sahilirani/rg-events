import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Category {
  id: number; name: string; slug: string; description: string; type: string; sortOrder: number; coverImage?: string
}

// ── Irani Convention Hall ── always shown, never replaced by backend ──────────
const IRANI_HALL: Category = {
  id: 21, name: 'Irani Convention Hall', slug: 'convention-hall', type: 'venue', sortOrder: 0,
  description: 'Our premium air-conditioned convention hall — perfect for grand weddings, receptions, corporate events and large celebrations up to 1000 guests.',
  coverImage: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=600&h=350&dpr=1',
}

// ── 20 service fallbacks (backend may override these) ────────────────────────
const FALLBACK_SERVICES: Category[] = [
  { id: 1,  name: 'Wedding Decoration',         slug: 'wedding',          type: 'traditional', sortOrder: 1,  description: 'Elegant and timeless wedding decorations that transform your venue into a dream setting.',          coverImage: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 2,  name: 'Reception Decoration',        slug: 'reception',        type: 'traditional', sortOrder: 2,  description: 'Stunning reception setups that create the perfect atmosphere for your celebration.',                coverImage: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 3,  name: 'Engagement Ceremony',         slug: 'engagement',       type: 'traditional', sortOrder: 3,  description: 'Beautiful engagement ceremony decorations to mark your special beginning.',                        coverImage: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 4,  name: 'Anniversary Celebrations',    slug: 'anniversary',      type: 'traditional', sortOrder: 4,  description: 'Celebrate your milestones with beautiful anniversary decorations.',                                coverImage: 'https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 5,  name: 'Birthday Parties',            slug: 'birthday',         type: 'traditional', sortOrder: 5,  description: 'Fun and vibrant birthday party setups for all ages.',                                              coverImage: 'https://images.pexels.com/photos/1543762/pexels-photo-1543762.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 6,  name: 'Haldi Ceremony',              slug: 'haldi',            type: 'traditional', sortOrder: 6,  description: 'Vibrant and colorful Haldi ceremony decorations with traditional touch.',                         coverImage: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 7,  name: 'Mehandi Ceremony',            slug: 'mehandi',          type: 'traditional', sortOrder: 7,  description: 'Elegant Mehandi ceremony decorations with floral and traditional elements.',                      coverImage: 'https://images.pexels.com/photos/2860800/pexels-photo-2860800.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 8,  name: 'Baby Shower',                 slug: 'baby-shower',      type: 'traditional', sortOrder: 8,  description: 'Adorable and heartwarming baby shower decorations for your little one.',                          coverImage: 'https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 9,  name: 'Naming Ceremony',             slug: 'naming-ceremony',  type: 'traditional', sortOrder: 9,  description: 'Sacred and beautiful naming ceremony decorations with traditional elements.',                     coverImage: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 10, name: 'Housewarming Ceremony',       slug: 'housewarming',     type: 'traditional', sortOrder: 10, description: 'Auspicious and beautiful housewarming ceremony decorations.',                                    coverImage: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 11, name: 'Fog Effects',                 slug: 'fog-effects',      type: 'effects',     sortOrder: 11, description: 'Magical fog effects that create a dreamy atmosphere for your event.',                             coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 12, name: 'Cold Pyro / Sparkle Effects', slug: 'sparkle-effects',  type: 'effects',     sortOrder: 12, description: 'Spectacular cold pyro and sparkle effects for grand entrances and celebrations.',                 coverImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 13, name: 'Bubble Effects',              slug: 'bubble-effects',   type: 'effects',     sortOrder: 13, description: 'Enchanting bubble effects that add a magical touch to any event.',                               coverImage: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 14, name: 'Laser Light Shows',           slug: 'laser-shows',      type: 'effects',     sortOrder: 14, description: 'Breathtaking laser light shows that transform any venue into a visual masterpiece.',              coverImage: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 15, name: 'Smoke Effects',               slug: 'smoke-effects',    type: 'effects',     sortOrder: 15, description: 'Professional smoke effects for dramatic entrances and atmosphere creation.',                      coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 16, name: 'Stage Lighting',              slug: 'stage-lighting',   type: 'effects',     sortOrder: 16, description: 'Professional stage lighting setups that make your event shine.',                                  coverImage: 'https://images.pexels.com/photos/196652/pexels-photo-196652.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 17, name: 'LED Decoration',              slug: 'led-decoration',   type: 'effects',     sortOrder: 17, description: 'Modern LED decoration setups that create stunning visual displays.',                              coverImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 18, name: 'Grand Couple Entry',          slug: 'couple-entry',     type: 'effects',     sortOrder: 18, description: 'Spectacular grand couple entry arrangements with special effects.',                               coverImage: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 19, name: 'Special Entry Effects',       slug: 'special-entry',    type: 'effects',     sortOrder: 19, description: 'Customized special entry effects for a memorable first impression.',                             coverImage: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
  { id: 20, name: 'Dance Floor Effects',         slug: 'dance-floor',      type: 'effects',     sortOrder: 20, description: 'Dynamic dance floor effects that keep the energy high all night long.',                          coverImage: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&dpr=1' },
]

const ICONS: Record<string, string> = {
  'convention-hall':'🏛️','wedding':'💍','reception':'🌹','engagement':'💎','anniversary':'🥂',
  'birthday':'🎂','haldi':'🌼','mehandi':'🌿','baby-shower':'👶','naming-ceremony':'🕊️',
  'housewarming':'🏠','fog-effects':'🌫️','sparkle-effects':'✨','bubble-effects':'🫧',
  'laser-shows':'🎆','smoke-effects':'💨','stage-lighting':'🎭','led-decoration':'💡',
  'couple-entry':'👫','special-entry':'🎊','dance-floor':'🪩',
}

// Cover image lookup (for when backend doesn't send cover images)
const COVER_IMAGES: Record<string, string> = Object.fromEntries(
  FALLBACK_SERVICES.map(s => [s.slug, s.coverImage!])
)
COVER_IMAGES['convention-hall'] = IRANI_HALL.coverImage!

export default function ServicesPage() {
  const [services, setServices] = useState<Category[]>(FALLBACK_SERVICES)

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then((data: Category[]) => {
        if (Array.isArray(data) && data.length > 0) {
          // Enrich backend data with our cover images (backend has no photos yet)
          const enriched = data.map(c => ({ ...c, coverImage: c.coverImage || COVER_IMAGES[c.slug] }))
          setServices(enriched)
        }
      })
      .catch(() => {})
  }, [])

  const traditional = services.filter(c => c.type === 'traditional').sort((a, b) => a.sortOrder - b.sortOrder)
  const effects     = services.filter(c => c.type === 'effects').sort((a, b) => a.sortOrder - b.sortOrder)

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

        {/* ── Our Venue — always shown ──────────────────────────────────────── */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
            <h2 className="font-serif text-3xl font-bold text-gold-500">Our Venue</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ServiceCard cat={IRANI_HALL} featured />
          </div>
        </div>

        {/* ── Traditional Events ───────────────────────────────────────────── */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
            <h2 className="font-serif text-3xl font-bold text-gold-500">Traditional Events</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {traditional.map(cat => <ServiceCard key={cat.id} cat={cat} />)}
          </div>
        </div>

        {/* ── Special Effects ──────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
            <h2 className="font-serif text-3xl font-bold text-gold-500">Special Effects & Entertainment</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {effects.map(cat => <ServiceCard key={cat.id} cat={cat} />)}
          </div>
        </div>

      </div>
    </div>
  )
}

function ServiceCard({ cat, featured = false }: { cat: Category; featured?: boolean }) {
  const icon = ICONS[cat.slug] || '🎪'
  const img  = cat.coverImage || COVER_IMAGES[cat.slug]

  return (
    <div className={`card-luxury flex flex-col hover:-translate-y-2 transition-all duration-300 group overflow-hidden ${featured ? 'md:flex-row' : ''}`}>

      {/* Image — Pexels CDN, small size, lazy load */}
      <div className={`relative flex-shrink-0 bg-zinc-900 ${featured ? 'md:w-1/2 h-56 md:h-auto' : 'h-44'}`}>
        {img && (
          <img
            src={img}
            alt={cat.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 text-3xl drop-shadow-lg">{icon}</span>
        {featured && (
          <span className="absolute top-3 left-3 bg-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full tracking-wide">
            ★ FEATURED VENUE
          </span>
        )}
      </div>

      {/* Text */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className={`font-serif font-bold text-gold-400 mb-2 group-hover:text-gold-300 transition-colors leading-snug ${featured ? 'text-2xl' : 'text-lg'}`}>
          {cat.name}
        </h3>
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
          <Link to={`/contact?event=${encodeURIComponent(cat.name)}`}
            className="w-full text-center bg-gold-500 text-black text-xs font-semibold py-2 px-3 rounded-lg hover:bg-gold-400 transition-all mt-1">
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  )
}
