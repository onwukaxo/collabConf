import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-gray-50 dark:bg-[#040d1a] transition-colors duration-500">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        {/* Faint ambient image in background */}
        <div className="absolute inset-0 bg-cover bg-center opacity-25 dark:opacity-25" style={{ backgroundImage: 'url(/images/hero_bg.png)'}} />
        
        {/* Cinematic Glowing Orb */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/20 dark:bg-gold-500/10 blur-[130px] rounded-full pointer-events-none" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#111827 1px, transparent 1px), linear-gradient(90deg, #111827 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Text & CTA */}
        <div className="lg:col-span-7 text-left pt-10">
          
          <div className="inline-flex items-center gap-3 px-4 py-2  border-gold-500/30 bg-gold-500/5 dark:bg-gold-500/10 mb-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <span className="w-2 h-2 bg-gold-500 animate-pulse" />
            <span className="font-body text-gold-600 dark:text-gold-400 text-[10px] sm:text-xs tracking-widest uppercase font-semibold">
              1st July 2026 • Benin City, Edo
            </span>
          </div>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-[5.5rem] font-medium text-gray-900 dark:text-champagne leading-[1.05] tracking-tight mb-2 opacity-0 animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            Collabo<br />
            <span className="italic font-light text-gray-400 dark:text-champagne/40">Conference.</span>
          </h1>
          
          <h2 className="font-display text-3xl sm:text-4xl text-gold-600 dark:text-gold-500 mb-6 opacity-0 animate-fade-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            AKA Akugbe
          </h2>
          
          <p className="font-body text-gray-600 dark:text-champagne/70 text-lg sm:text-xl font-light max-w-xl mb-10 opacity-0 animate-fade-up" style={{ animationDelay: '0.5s', animationFillMode: 'forwards', lineHeight: 1.6 }}>
            Connecting Investors. Catalyzing Projects. Transforming Edo State. Join the premier collective of pioneers shaping the future of African real estate.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 opacity-0 animate-fade-up" style={{ animationDelay: '0.7s', animationFillMode: 'forwards' }}>
            <Link to="/register" className="group relative overflow-hidden bg-gold-500 text-navy-950 font-body font-semibold px-8 py-4 tracking-widest uppercase text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] w-full sm:w-auto text-center">
              <span className="relative z-10">Secure Your Seat</span>
              <div className="absolute inset-0 h-full w-0 bg-white/20 transition-all duration-300 ease-out group-hover:w-full" />
            </Link>
            <Link to="/about" className="group flex items-center justify-center gap-3 text-gray-800 dark:text-champagne/80 hover:text-gold-600 dark:hover:text-gold-400 font-body text-sm px-2 py-4 tracking-widest uppercase transition-colors w-full sm:w-auto">
              <span>Explore Agenda</span>
              <svg className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          
        </div>

        {/* Right Column: Visual Showcase */}
        <div className="lg:col-span-5 relative opacity-0 animate-fade-in hidden md:block" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
          
          {/* Main Visual Window */}
          <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl border border-gray-200 dark:border-white/10 group bg-gray-100 dark:bg-navy-900">
            {/* The actual image now behaves cleanly inside a defined container */}
            <img src="/images/hero_side.png" alt="Collabo Conference Showcase" className="w-full h-auto object-contain transition-transform duration-1000 group-hover:scale-[1.02]" />
            
            {/* Soft inner glow gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent pointer-events-none" />
          </div>
          
          {/* Decorative Accents */}
          <div className="absolute -top-8 -right-8 w-32 h-32 opacity-20 dark:opacity-40 -z-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#c9a84c 2px, transparent 2px)', backgroundSize: '16px 16px' }} />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 opacity-20 dark:opacity-40 -z-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#c9a84c 2px, transparent 2px)', backgroundSize: '16px 16px' }} />
          
        </div>

      </div>

    </section>
  )
}
