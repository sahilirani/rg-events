export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen pt-24">
      {/* Hero */}
      <div className="text-center py-20 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.1) 0%, transparent 60%)' }}>
        <h1 className="section-title mb-4">Making Every Celebration Extraordinary.</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
          RG Events is dedicated to transforming your special occasions into unforgettable experiences. From elegant wedding decorations and beautiful celebrations to spectacular lighting and special effects, we bring creativity, passion, and perfection to every event.
        </p>
      </div>

      {/* Story / Mission / Vision */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: '📖', title: 'Our Story', desc: 'Founded with a passion for creating extraordinary experiences, RG Events has grown from a small decoration service to a full-scale event management company. Our journey began with a simple belief: every celebration deserves to be extraordinary.' },
          { icon: '🎯', title: 'Our Mission', desc: 'To deliver unparalleled event experiences that exceed our clients\' expectations through creative design, meticulous attention to detail, and flawless execution. We are committed to making every event a cherished memory.' },
          { icon: '🌟', title: 'Our Vision', desc: 'To be the most trusted and innovative event management company, known for transforming ordinary occasions into extraordinary celebrations that last in the hearts of our clients forever.' },
        ].map(item => (
          <div key={item.title} className="card-luxury p-8 text-center hover:-translate-y-2 transition-all duration-300">
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="font-serif text-2xl font-bold text-gold-500 mb-4">{item.title}</h3>
            <p className="text-white/60 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Why Choose Us */}
      <div className="bg-gradient-to-b from-zinc-950 to-black py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title mb-4">Why Choose RG Events?</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎨', title: 'Creative Decorations', desc: 'Unique and stunning event decoration concepts tailored to your vision.' },
              { icon: '👔', title: 'Professional Management', desc: 'Expert team ensuring flawless execution from planning to completion.' },
              { icon: '📦', title: 'Customized Packages', desc: 'Flexible packages designed to match your requirements and budget.' },
              { icon: '💎', title: 'Premium Quality', desc: 'Only the finest materials and equipment for a luxurious experience.' },
              { icon: '✨', title: 'Unique Special Effects', desc: 'State-of-the-art fog, pyro, laser, and LED effects for wow moments.' },
              { icon: '🏆', title: 'Experienced Team', desc: 'Years of expertise in creating unforgettable events.' },
              { icon: '😊', title: 'Client Satisfaction', desc: '100% dedication to making your event exceed expectations.' },
              { icon: '📸', title: 'Creativity & Quality', desc: 'Meticulous attention to every detail for a perfect celebration.' },
            ].map(feature => (
              <div key={feature.title} className="card-luxury p-6 hover:-translate-y-1 transition-all duration-300">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h4 className="font-serif font-bold text-gold-400 mb-2">{feature.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
