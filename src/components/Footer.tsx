import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'

export default function Footer() {
  const settings = useSettings()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center">
                <span className="text-black font-bold text-lg font-serif">RG</span>
              </div>
              <div>
                <div className="text-gold-500 font-serif font-bold text-xl">RG EVENTS</div>
                <div className="text-champagne/60 text-xs tracking-widest">CREATING MEMORIES</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">Creating Memories That Last Forever. Premium event management and decoration services.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold-500 font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={label}><Link to={href} className="text-white/60 hover:text-gold-500 transition-colors text-sm">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gold-500 font-serif font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-white/60 text-sm">
              {['Wedding Decoration', 'Reception Decoration', 'Birthday Parties', 'Fog Effects', 'Laser Light Shows', 'LED Decoration'].map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold-500 font-serif font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-white/60">
              {settings.phone && <div>📞 {settings.phone}</div>}
              {settings.email && <div>✉️ {settings.email}</div>}
              {settings.location && <div>📍 {settings.location}</div>}
              {settings.instagram && (
                <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-gold-500 hover:text-gold-400 transition-colors block">📸 Instagram</a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gold-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">© {year} RG Events. All rights reserved.</p>
          <p className="text-white/40 text-sm">Crafted with ❤️ for unforgettable moments</p>
        </div>
      </div>
    </footer>
  )
}
