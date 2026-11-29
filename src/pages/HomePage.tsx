import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'

interface MediaItem { id: number; url: string; type: string; title: string; categoryName: string; categorySlug: string }
interface Testimonial { id: number; customerName: string; feedback: string; rating: number }

const SERVICES_PREVIEW = [
  { slug: 'wedding', icon: '💍', name: 'Wedding Decoration', desc: 'Timeless elegance for your perfect day' },
  { slug: 'fog-effects', icon: '🌫️', name: 'Fog Effects', desc: 'Dreamy atmospheric fog for magical moments' },
  { slug: 'sparkle-effects', icon: '✨', name: 'Cold Pyro Effects', desc: 'Spectacular sparkle for grand celebrations' },
  { slug: 'laser-shows', icon: '🎆', name: 'Laser Light Shows', desc: 'Breathtaking visual spectacles' },
  { slug: 'reception', icon: '🌹', name: 'Reception Decoration', desc: 'Stunning reception setups' },
  { slug: 'led-decoration', icon: '💡', name: 'LED Decoration', desc: 'Modern LED displays & decor' },
]

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  { id: 1, customerName: 'Priya & Rahul Sharma',    feedback: 'RG Events made our wedding absolutely magical! The decorations were beyond our expectations. Every detail was perfect.',          rating: 5 },
  { id: 2, customerName: 'Meera Patel',              feedback: 'The fog effects for our reception were stunning! Everyone was amazed. RG Events team is incredibly professional.',              rating: 5 },
  { id: 3, customerName: 'Anita & Suresh Kumar',    feedback: 'Our anniversary celebration was perfect. The team understood our vision and executed it beautifully.',                           rating: 5 },
  { id: 4, customerName: 'Divya Krishnamurthy',     feedback: 'The Mehandi ceremony decorations were gorgeous. Traditional yet modern touch. Highly recommend RG Events!',                     rating: 5 },
  { id: 5, customerName: 'Rajesh & Family',         feedback: 'Baby shower decorations were adorable! Every guest loved it. Thank you RG Events for making it special.',                       rating: 5 },
  { id: 6, customerName: 'Sunita Verma',            feedback: 'The laser light show was absolutely spectacular. Best event we have ever attended!',                                            rating: 5 },
]

export default function HomePage() {
  const settings = useSettings()
  const [latestPhotos, setLatestPhotos] = useState<MediaItem[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>(FALLBACK_TESTIMONIALS)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/media/latest?type=photo&limit=8').then(r => r.json()).then(setLatestPhotos).catch(() => {})
    fetch('/api/testimonials').then(r => r.json()).then(data => { if (Array.isArray(data) && data.length > 0) setTestimonials(data) }).catch(() => {})
  }, [])

  useEffect(() => {
    if (testimonials.length === 0) return
    const timer = setInterval(() => setTestimonialIdx(i => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [testimonials])

  const whatsappNumber = settings.whatsapp?.replace(/\D/g, '') || ''

  return (
    <div className="bg-black">
      {/* HERO SECTION */}
      <div ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(212,175,55,0.1) 0%, transparent 60%), linear-gradient(135deg, #000000 0%, #0a0a1a 50%, #000000 100%)'
        }} />
        {/* Decorative gold lines */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 100px, rgba(212,175,55,0.1) 100px, rgba(212,175,55,0.1) 101px)'
        }} />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-gold-500/40 rounded-full px-5 py-2 mb-8 bg-gold-500/5">
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
            <span className="text-gold-400 text-sm font-medium tracking-wider">Premium Event Management</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="block text-white">Your Celebration,</span>
            <span className="block" style={{ background: 'linear-gradient(135deg, #D4AF37, #F7E7CE, #D4AF37)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Our Passion.</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/70 mb-4 font-light">
            We Turn Your Special Moments Into Extraordinary Memories.
          </p>
          <p className="text-gold-500/80 text-sm md:text-base tracking-widest uppercase mb-12">
            Creating Memories That Last Forever
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/services" className="btn-gold text-base">Explore Services</Link>
            <Link to="/contact" className="btn-outline-gold text-base">Book Your Event</Link>
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello%20RG%20Events!%20I%20want%20to%20book%20an%20event.`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-green-500 text-green-400 font-semibold px-8 py-3 rounded-full hover:bg-green-500 hover:text-black transition-all duration-300"
              >
                <span>WhatsApp Us</span>
              </a>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gold-500/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-gradient-to-r from-gold-900/20 via-gold-800/10 to-gold-900/20 border-y border-gold-500/20 py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Events Completed' },
            { number: '100%', label: 'Client Satisfaction' },
            { number: '20+', label: 'Event Categories' },
            { number: '10+', label: 'Years Experience' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl md:text-4xl font-bold text-gold-500 mb-1">{stat.number}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED SERVICES */}
      <div className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Our Premium Services</h2>
          <div className="gold-divider" />
          <p className="text-white/60 max-w-2xl mx-auto mt-4">From elegant traditional decorations to spectacular special effects, we create experiences that leave lasting impressions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_PREVIEW.map((service) => (
            <Link key={service.slug} to={`/gallery/${service.slug}`}
              className="card-luxury p-6 group cursor-pointer hover:-translate-y-1 transition-all duration-300">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-serif text-xl font-bold text-gold-400 mb-2 group-hover:text-gold-300 transition-colors">{service.name}</h3>
              <p className="text-white/60 text-sm mb-4">{service.desc}</p>
              <div className="flex items-center gap-1 text-gold-500/70 text-sm font-medium group-hover:gap-2 transition-all">
                <span>View Gallery</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-outline-gold">View All Services</Link>
        </div>
      </div>

      {/* LATEST GALLERY PREVIEW */}
      {latestPhotos.length > 0 && (
        <div className="py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Our Latest Work</h2>
              <div className="gold-divider" />
              <p className="text-white/60 mt-4">A glimpse of our most recent creations</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {latestPhotos.map(photo => (
                <Link key={photo.id} to={`/gallery/${photo.categorySlug}`}
                  className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer">
                  <img src={photo.url} alt={photo.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <span className="text-gold-400 text-xs font-medium">{photo.categoryName}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <div className="py-24 px-4 max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-4">What Our Clients Say</h2>
          <div className="gold-divider mb-12" />

          <div className="relative card-luxury p-10 md:p-14">
            <div className="text-6xl text-gold-500/30 font-serif absolute top-4 left-6">"</div>
            <div className="relative z-10">
              <p className="text-white/80 text-lg md:text-xl leading-relaxed italic mb-6">
                {testimonials[testimonialIdx]?.feedback}
              </p>
              <div className="flex justify-center gap-1 mb-3">
                {Array.from({ length: testimonials[testimonialIdx]?.rating || 5 }).map((_, i) => (
                  <span key={i} className="text-gold-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gold-500 font-semibold font-serif">{testimonials[testimonialIdx]?.customerName}</p>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimonialIdx(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === testimonialIdx ? 'bg-gold-500 w-6' : 'bg-white/30'}`} />
            ))}
          </div>
        </div>
      )}

      {/* CTA SECTION */}
      <div className="py-24 px-4 text-center bg-gradient-to-b from-black to-zinc-950 border-t border-gold-500/10">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Ready to Create Your <span className="text-gold-500">Perfect Event?</span></h2>
        <p className="text-white/60 max-w-xl mx-auto mb-10 text-lg">Let RG Events transform your vision into an extraordinary celebration that you and your guests will remember forever.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-gold">Book Your Event Now</Link>
          {whatsappNumber && (
            <a href={`https://wa.me/${whatsappNumber}?text=Hello%20RG%20Events!`} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">WhatsApp Enquiry</a>
          )}
        </div>
      </div>
    </div>
  )
}
