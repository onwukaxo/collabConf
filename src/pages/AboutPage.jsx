import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { value: '500+', label: 'Attendees' },
  { value: '40+', label: 'Speakers' },
  { value: '1', label: 'Power Day' },
  { value: '₦2T+', label: 'Deals Facilitated' },
]

export default function AboutPage() {
  useScrollReveal()

  return (
    <main className="pt-32 pb-20 min-h-screen bg-white dark:bg-navy-950">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto px-6 mb-20 reveal">
        <span className="gold-line" />
        <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">About Collabo</p>
        <h1 className="font-display text-5xl md:text-7xl font-light text-gray-900 dark:text-champagne leading-tight mb-6">
          Unity in Purpose.<br />
          <span className="italic text-gold-500">Collaboration in Action.</span>
        </h1>
        <p className="font-body text-gray-800 dark:text-champagne/80 text-lg md:text-xl font-light max-w-2xl mx-auto">
          The Collabo Conference (also known as Akugbe the Benin word for "Unity" or "Collaboration") is a premier gathering designed to bring together visionary investors, industry leaders, entrepreneurs, and key stakeholders to pool resources and ignite transformative projects across Edo State.
        </p>
      </section>

      {/* The Vision text block */}
      <section className="max-w-3xl mx-auto px-6 mb-24 reveal text-center">
        <p className="font-body text-gray-800 dark:text-champagne/80 text-base leading-relaxed font-light mb-6">
          In a world where great ideas often lack the right capital and partnerships, Collabo serves as the powerful bridge. It is not just another conference, it is a strategic platform where opportunities meet execution, and where investment capital is matched with high impact, revenue generating initiatives.
        </p>
        <div className="w-24 h-px bg-gold-500/50 mx-auto mt-10"></div>
      </section>

      {/* Stats Full-width Bar */}
      <section className="bg-gray-50 dark:bg-navy-900 py-16 border-y border-gray-200 dark:border-white/5 mb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((s, i) => (
              <div key={i} className="reveal text-center" style={{ transitionDelay: `${i * 0.1}s` }}>
                <p className="font-display text-5xl font-semibold text-gold-500 mb-2">{s.value}</p>
                <p className="font-body text-gray-800 dark:text-champagne/50 tracking-widest uppercase text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="text-center mb-16 reveal">
          <h2 className="font-display text-4xl text-gray-900 dark:text-champagne mb-4">This Year's Focus</h2>
          <p className="font-body text-gray-800 dark:text-champagne/60 max-w-2xl mx-auto">
            The 2026 edition of Collabo places a sharp spotlight on two critical sectors with immense potential to drive economic growth in Edo State.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="reveal bg-white dark:bg-navy-950 border border-gray-200 dark:border-gold-500/20 p-10 hover:border-gold-500/50 transition-colors">
            <h3 className="font-display text-2xl text-gray-900 dark:text-champagne mb-4">Real Estate Development</h3>
            <p className="font-body text-gray-800 dark:text-champagne/80 text-sm leading-relaxed">
              Exploring opportunities in residential, commercial, and mixed-use projects that will shape the future of Benin City and beyond. We are focused on sustainable, scalable projects that provide massive ROI while upgrading state infrastructure.
            </p>
          </div>
          <div className="reveal bg-white dark:bg-navy-950 border border-gray-200 dark:border-gold-500/20 p-10 hover:border-gold-500/50 transition-colors" style={{ transitionDelay: '0.1s' }}>
            <h3 className="font-display text-2xl text-gray-900 dark:text-champagne mb-4">Information Technology</h3>
            <p className="font-body text-gray-800 dark:text-champagne/80 text-sm leading-relaxed">
              Showcasing cutting-edge solutions in fintech, agritech, edtech, cybersecurity, software development, and digital infrastructure. Connecting Edo-based talent and startups directly with institutional funding.
            </p>
          </div>
        </div>
      </section>

      {/* Why Attend & Details */}
      <section className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        <div className="reveal">
          <h2 className="font-display text-4xl text-gray-900 dark:text-champagne mb-8">Why Attend Collabo?</h2>
          <ul className="space-y-6">
            {[
              "Network with high-net-worth investors, developers, tech innovators, and government representatives",
              "Discover bankable real estate and IT projects ready for funding",
              "Forge strategic partnerships and collaborations (Akugbe)",
              "Gain insights from industry experts on market trends and investment opportunities in Edo State",
              "Be part of the movement to position Benin City and Edo State as a leading hub for investment and innovation in Nigeria"
            ].map((item, i) => (
              <li key={i} className="flex gap-4">
                <span className="text-gold-500 shrink-0 mt-1">✦</span>
                <span className="font-body text-gray-800 dark:text-champagne/80 text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="reveal bg-gradient-to-br from-gray-50 dark:from-navy-900 to-white dark:to-navy-950 border border-gray-200 dark:border-gold-500/20 p-10">
          <h3 className="font-display text-3xl text-gold-500 mb-6">Event Details</h3>
          <div className="space-y-6 font-body text-gray-900 dark:text-champagne">
            <div>
              <p className="text-gray-700 dark:text-champagne/50 text-xs tracking-widest uppercase mb-1">Date</p>
              <p className="text-lg">Tuesday, 1st July 2026</p>
            </div>
            <div>
              <p className="text-gray-700 dark:text-champagne/50 text-xs tracking-widest uppercase mb-1">Time</p>
              <p className="text-lg">12:00 PM Prompt</p>
            </div>
            <div>
              <p className="text-gray-700 dark:text-champagne/50 text-xs tracking-widest uppercase mb-1">Venue</p>
              <p className="text-lg">Victor Uwaifo Creative Hub, Benin City</p>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gold-500/20">
            <p className="font-body text-gray-800 dark:text-champagne/80 text-sm mb-6">
              Mark your calendar and join us for a day of meaningful connections, powerful deals, and lasting impact.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
