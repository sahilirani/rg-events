import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'

const EVENT_TYPES = [
  'Wedding Decoration', 'Reception Decoration', 'Engagement Ceremony', 'Anniversary Celebrations',
  'Birthday Party', 'Haldi Ceremony', 'Mehandi Ceremony', 'Baby Shower', 'Naming Ceremony',
  'Housewarming Ceremony', 'Fog Effects', 'Cold Pyro / Sparkle Effects', 'Bubble Effects',
  'Laser Light Show', 'Smoke Effects', 'Stage Lighting', 'LED Decoration', 'Grand Couple Entry',
  'Special Entry Effects', 'Dance Floor Effects', 'Other'
]

interface FormData {
  customerName: string; mobileNumber: string; email: string; eventType: string;
  eventDate: string; eventLocation: string; expectedBudget: string; additionalRequirements: string
}

export default function ContactPage() {
  const settings = useSettings()
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<FormData>({
    customerName: '', mobileNumber: '', email: '',
    eventType: searchParams.get('event') || '',
    eventDate: '', eventLocation: '', expectedBudget: '', additionalRequirements: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message)
        setForm({ customerName: '', mobileNumber: '', email: '', eventType: '', eventDate: '', eventLocation: '', expectedBudget: '', additionalRequirements: '' })
      } else {
        setStatus('error')
        setMessage(data.error || 'Submission failed')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  const whatsappNumber = settings.whatsapp?.replace(/\D/g, '') || ''
  const whatsappMsg = `Hello RG Events!%0AName: ${form.customerName}%0APhone: ${form.mobileNumber}%0AEvent: ${form.eventType}%0ADate: ${form.eventDate}%0ALocation: ${form.eventLocation}%0ABudget: ${form.expectedBudget}%0ARequirements: ${form.additionalRequirements}`

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      <div className="text-center py-16 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 60%)' }}>
        <h1 className="section-title mb-4">Contact Us</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-xl mx-auto mt-4">Let us help you create an unforgettable event. Fill in your details and we will get back to you shortly.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="card-luxury p-6">
            <h3 className="font-serif text-2xl font-bold text-gold-500 mb-6">Get In Touch</h3>
            {[
              { icon: '📞', label: 'Phone', value: settings.phone, href: `tel:${settings.phone}` },
              { icon: '💬', label: 'WhatsApp', value: settings.whatsapp, href: `https://wa.me/${whatsappNumber}` },
              { icon: '✉️', label: 'Email', value: settings.email, href: `mailto:${settings.email}` },
              { icon: '📍', label: 'Location', value: settings.location, href: undefined },
            ].filter(i => i.value).map(item => (
              <div key={item.label} className="flex items-start gap-4 mb-5">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-gold-500/70 text-xs font-medium uppercase tracking-wider mb-1">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gold-500 transition-colors">{item.value}</a>
                  ) : (
                    <span className="text-white">{item.value}</span>
                  )}
                </div>
              </div>
            ))}
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-gold-500 hover:text-gold-400 transition-colors mt-4 border border-gold-500/30 rounded-lg p-3">
                <span className="text-xl">📸</span> Follow us on Instagram
              </a>
            )}
          </div>

          {whatsappNumber && (
            <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-bold text-lg text-black transition-all hover:scale-105 shadow-xl"
              style={{ backgroundColor: '#25D366' }}>
              💬 WhatsApp Enquiry
            </a>
          )}
        </div>

        {/* Form */}
        <div className="lg:col-span-2 card-luxury p-8">
          <h3 className="font-serif text-2xl font-bold text-gold-500 mb-6">Book Your Event</h3>

          {status === 'success' ? (
            <div className="text-center py-10">
              <div className="text-6xl mb-4">🎉</div>
              <h4 className="font-serif text-2xl text-gold-500 mb-2">Enquiry Submitted!</h4>
              <p className="text-white/60 mb-6">{message}</p>
              {whatsappNumber && (
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer"
                  className="btn-gold inline-block">Also Send on WhatsApp</a>
              )}
              <button onClick={() => setStatus('idle')} className="btn-outline-gold ml-3">New Enquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { name: 'customerName', label: 'Full Name *', placeholder: 'Your Name', type: 'text', required: true },
                  { name: 'mobileNumber', label: 'Mobile Number *', placeholder: '+91 XXXXXXXXXX', type: 'tel', required: true },
                  { name: 'email', label: 'Email Address', placeholder: 'your@email.com', type: 'email', required: false },
                  { name: 'eventDate', label: 'Event Date', placeholder: '', type: 'date', required: false },
                  { name: 'eventLocation', label: 'Event Location', placeholder: 'City, Venue', type: 'text', required: false },
                  { name: 'expectedBudget', label: 'Expected Budget', placeholder: 'e.g., ₹50,000 - ₹1,00,000', type: 'text', required: false },
                ].map(field => (
                  <div key={field.name}>
                    <label className="block text-gold-500/80 text-sm font-medium mb-1.5">{field.label}</label>
                    <input name={field.name} type={field.type} required={field.required} placeholder={field.placeholder}
                      value={(form as any)[field.name]} onChange={handleChange}
                      className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors" />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-gold-500/80 text-sm font-medium mb-1.5">Select Event Type *</label>
                <select name="eventType" required value={form.eventType} onChange={handleChange}
                  className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors">
                  <option value="">Choose Event Type</option>
                  {EVENT_TYPES.map(et => <option key={et} value={et}>{et}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-gold-500/80 text-sm font-medium mb-1.5">Additional Requirements</label>
                <textarea name="additionalRequirements" rows={4} placeholder="Tell us about your vision, theme, or any special requirements..."
                  value={form.additionalRequirements} onChange={handleChange}
                  className="w-full bg-zinc-900 border border-gold-500/20 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold-500 transition-colors resize-none" />
              </div>

              {status === 'error' && <p className="text-red-400 text-sm bg-red-900/20 border border-red-500/30 rounded-lg px-4 py-2">{message}</p>}

              <div className="flex gap-3">
                <button type="submit" disabled={status === 'loading'}
                  className="btn-gold flex-1 disabled:opacity-50 disabled:cursor-not-allowed">
                  {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                {whatsappNumber && (
                  <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-black transition-all hover:scale-105"
                    style={{ backgroundColor: '#25D366' }}>
                    💬
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Location Map */}
      {settings.location && (
        <div className="max-w-6xl mx-auto px-4 mt-10">
          <div className="card-luxury overflow-hidden rounded-2xl">
            {settings.maps_embed ? (
              <iframe
                src={settings.maps_embed.includes('embed') ? settings.maps_embed : `https://maps.google.com/maps?q=${encodeURIComponent(settings.location)}&output=embed`}
                width="100%" height="320" style={{ border: 0 }} allowFullScreen loading="lazy" title="RG Events Location"
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center px-6">
                <span className="text-5xl">📍</span>
                <h4 className="font-serif text-2xl text-gold-500 font-bold">Find Us Here</h4>
                <p className="text-white/70 text-lg">{settings.location}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-gold mt-2"
                >
                  🗺️ Open in Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
