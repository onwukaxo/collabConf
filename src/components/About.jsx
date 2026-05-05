import { Link } from 'react-router-dom'

const stats = [
  { value: '500+', label: 'Attendees' },
  { value: '40+', label: 'Speakers' },
  { value: '1', label: 'Power Day' },
  { value: '₦2T+', label: 'Deals Facilitated' },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-white dark:bg-navy-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text */}
          <div className="reveal">
            <span className="gold-line" />
            <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">About The Conference</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne leading-tight mb-8">
              Welcome to <span className="italic text-gold-500">Collabo 2026</span>
            </h2>
            <div className="space-y-5 font-body text-gray-800 dark:text-champagne/80 text-base leading-relaxed font-light">
              <p>
                The Collabo Conference (also known as Akugbe the Benin word for "Unity" or "Collaboration") is a premier gathering designed to bring together visionary investors, industry leaders, entrepreneurs, and key stakeholders to pool resources and ignite transformative projects across Edo State.
              </p>
              <p>
                In a world where great ideas often lack the right capital and partnerships, Collabo serves as the powerful bridge. It is not just another conference, it is a strategic platform where opportunities meet execution, and where investment capital is matched with high impact, revenue generating initiatives.
              </p>
              <div className="mt-8 pt-4">
                <Link
                  to="/about"
                  className="inline-block border border-gold-500 hover:bg-gold-500 text-gold-500 hover:text-white dark:hover:text-navy-950 font-body text-sm px-8 py-3 tracking-widest uppercase transition-all duration-300"
                >
                  Read the Full Vision
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Image + accent */}
          <div className="reveal relative">
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold-500/20" />
            <img
              src="/images/about_image.png"
              alt="The Collabo Conference networking"
              className="relative z-10 w-full object-cover shadow-[0_0_30px_rgba(201,168,76,0.15)]"
            />
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-24 gold-divider" />
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="reveal text-center" style={{ transitionDelay: `${i * 0.1}s` }}>
              <p className="font-display text-5xl font-semibold text-gold-500 mb-2">{s.value}</p>
              <p className="font-body text-gray-800 dark:text-champagne/50 tracking-widest uppercase text-xs">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 gold-divider" />
      </div>
    </section>
  )
}


