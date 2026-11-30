import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Category {
  id: number; name: string; slug: string; description: string; type: string; sortOrder: number; coverImage?: string
}

// Real aesthetic Unsplash images for each service
const FALLBACK_CATEGORIES: Category[] = [
  // ── VENUE ──────────────────────────────────────────────────────────────────
  { id: 21, name: 'Irani Convention Hall',       slug: 'convention-hall',  description: 'Our premium air-conditioned convention hall — perfect for grand weddings, receptions, corporate events and large celebrations up to 1000 guests.',          type: 'venue',       sortOrder: 0,  coverImage: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&h=350&q=80' },

  // ── TRADITIONAL EVENTS ─────────────────────────────────────────────────────
  { id: 1,  name: 'Wedding Decoration',         slug: 'wedding',          description: 'Elegant and timeless wedding decorations that transform your venue into a dream setting.',                                                                type: 'traditional', sortOrder: 1,  coverImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 2,  name: 'Reception Decoration',        slug: 'reception',        description: 'Stunning reception setups that create the perfect atmosphere for your celebration.',                                                                       type: 'traditional', sortOrder: 2,  coverImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 3,  name: 'Engagement Ceremony',         slug: 'engagement',       description: 'Beautiful engagement ceremony decorations to mark your special beginning.',                                                                               type: 'traditional', sortOrder: 3,  coverImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 4,  name: 'Anniversary Celebrations',    slug: 'anniversary',      description: 'Celebrate your milestones with beautiful anniversary decorations.',                                                                                        type: 'traditional', sortOrder: 4,  coverImage: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 5,  name: 'Birthday Parties',            slug: 'birthday',         description: 'Fun and vibrant birthday party setups for all ages.',                                                                                                     type: 'traditional', sortOrder: 5,  coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 6,  name: 'Haldi Ceremony',              slug: 'haldi',            description: 'Vibrant and colorful Haldi ceremony decorations with traditional touch.',                                                                                  type: 'traditional', sortOrder: 6,  coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 7,  name: 'Mehandi Ceremony',            slug: 'mehandi',          description: 'Elegant Mehandi ceremony decorations with floral and traditional elements.',                                                                               type: 'traditional', sortOrder: 7,  coverImage: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 8,  name: 'Baby Shower',                 slug: 'baby-shower',      description: 'Adorable and heartwarming baby shower decorations for your little one.',                                                                                   type: 'traditional', sortOrder: 8,  coverImage: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 9,  name: 'Naming Ceremony',             slug: 'naming-ceremony',  description: 'Sacred and beautiful naming ceremony decorations with traditional elements.',                                                                              type: 'traditional', sortOrder: 9,  coverImage: 'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 10, name: 'Housewarming Ceremony',       slug: 'housewarming',     description: 'Auspicious and beautiful housewarming ceremony decorations.',                                                                                             type: 'traditional', sortOrder: 10, coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&h=300&q=80' },

  // ── SPECIAL EFFECTS ────────────────────────────────────────────────────────
  { id: 11, name: 'Fog Effects',                 slug: 'fog-effects',      description: 'Magical fog effects that create a dreamy atmosphere for your event.',                                                                                     type: 'effects',     sortOrder: 11, coverImage: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 12, name: 'Cold Pyro / Sparkle Effects', slug: 'sparkle-effects',  description: 'Spectacular cold pyro and sparkle effects for grand entrances and celebrations.',                                                                          type: 'effects',     sortOrder: 12, coverImage: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 13, name: 'Bubble Effects',              slug: 'bubble-effects',   description: 'Enchanting bubble effects that add a magical touch to any event.',                                                                                        type: 'effects',     sortOrder: 13, coverImage: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 14, name: 'Laser Light Shows',           slug: 'laser-shows',      description: 'Breathtaking laser light shows that transform any venue into a visual masterpiece.',                                                                       type: 'effects',     sortOrder: 14, coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 15, name: 'Smoke Effects',               slug: 'smoke-effects',    description: 'Professional smoke effects for dramatic entrances and atmosphere creation.',                                                                               type: 'effects',     sortOrder: 15, coverImage: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 16, name: 'Stage Lighting',              slug: 'stage-lighting',   description: 'Professional stage lighting setups that make your event shine.',                                                                                           type: 'effects',     sortOrder: 16, coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 17, name: 'LED Decoration',              slug: 'led-decoration',   description: 'Modern LED decoration setups that create stunning visual displays.',                                                                                       type: 'effects',     sortOrder: 17, coverImage: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 18, name: 'Grand Couple Entry',          slug: 'couple-entry',     description: 'Spectacular grand couple entry arrangements with special effects.',                                                                                        type: 'effects',     sortOrder: 18, coverImage: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 19, name: 'Special Entry Effects',       slug: 'special-entry',    description: 'Customized special entry effects for a memorable first impression.',                                                                                      type: 'effects',     sortOrder: 19, coverImage: 'https://images.unsplash.com/photo-1548690312-1abf7cb5d3c0?auto=format&fit=crop&w=500&h=300&q=80' },
  { id: 20, name: 'Dance Floor Effects',         slug: 'dance-floor',      description: 'Dynamic dance floor effects that keep the energy high all night long.',                                                                                   type: 'effects',     sortOrder: 20, coverImage: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=500&h=300&q=80' },
]

export default function ServicesPage() {
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES)

  useEffect(() => {
    fetch('/api/categories')
      .then(r => r.json())
      .then(data => { if (Array.isArray(data) && data.length > 0) setCategories(data) })
      .catch(() => { /* use fallback */ })
  }, [])

  const venue      = categories.filter(c => c.type === 'venue')
  const traditional = categories.filter(c => c.type === 'traditional').sort((a, b) => a.sortOrder - b.sortOrder)
  const effects     = categories.filter(c => c.type === 'effects').sort((a, b) => a.sortOrder - b.sortOrder)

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

        {/* ── Our Venue ── */}
        {(venue.length > 0 || FALLBACK_CATEGORIES.some(c => c.type === 'venue')) && (
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold-500" />
              <h2 className="font-serif text-3xl font-bold text-gold-500">Our Venue</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-gold-500/50 to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(venue.length > 0 ? venue : FALLBACK_CATEGORIES.filter(c => c.type === 'venue')).map(cat => (
                <ServiceCard key={cat.id} cat={cat} featured />
              ))}
            </div>
          </div>
        )}

        {/* ── Traditional Events ── */}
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

        {/* ── Special Effects ── */}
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

function ServiceCard({ cat, featured = false }: { cat: Category; icon?: string; featured?: boolean }) {
  return (
    <div className={`card-luxury flex flex-col hover:-translate-y-2 transition-all duration-300 group ${featured ? 'md:flex-row' : ''}`}>
      {/* Cover image */}
      <div className={`relative overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-800 ${featured ? 'md:w-1/2 h-56 md:h-auto' : 'h-44'} flex-shrink-0`}>
        {cat.coverImage ? (
          <img
            src={cat.coverImage}
            alt={cat.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl opacity-40">🎪</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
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
          <Link
            to={`/gallery/${cat.slug}?tab=photos`}
            className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all"
          >
            📷 Gallery
          </Link>
          <Link
            to={`/gallery/${cat.slug}?tab=videos`}
            className="flex-1 text-center border border-gold-500/40 text-gold-500 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gold-500 hover:text-black transition-all"
          >
            🎬 Videos
          </Link>
          <Link
            to={`/contact?event=${encodeURIComponent(cat.name)}`}
            className="w-full text-center bg-gold-500 text-black text-xs font-semibold py-2 px-3 rounded-lg hover:bg-gold-400 transition-all mt-1"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  )
}
