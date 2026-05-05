const speakers = [
  { name: 'Amara Okonkwo', title: 'Managing Director', company: 'Meridian Capital Partners', img: 'https://placehold.co/320x380/0a1f3f/c9a84c?text=AO' },
  { name: 'David Mensah', title: 'Head of Real Assets', company: 'Stonebridge Investment Group', img: 'https://placehold.co/320x380/061226/c9a84c?text=DM' },
  { name: 'Funke Adeyemi', title: 'CEO & Founder', company: 'PropVault Technologies', img: 'https://placehold.co/320x380/0d2b57/c9a84c?text=FA' },
  { name: 'Charles Eze', title: 'Director of Urban Development', company: 'Federal Ministry of Housing', img: 'https://placehold.co/320x380/0a1f3f/e8c547?text=CE' },
  { name: 'Ngozi Obi-Williams', title: 'Principal Partner', company: 'NovaCrest Realty Fund', img: 'https://placehold.co/320x380/061226/e8c547?text=NO' },
  { name: 'Tunde Fashola', title: 'Chief Investment Officer', company: 'Continental Asset Management', img: 'https://placehold.co/320x380/0d2b57/e8c547?text=TF' },
  { name: 'Ifeoma Chibuike', title: 'Partner, Real Estate', company: 'Apex Legal Advisors', img: 'https://placehold.co/320x380/0a1f3f/c9a84c?text=IC' },
  { name: 'Marcus Oyelaran', title: 'Founder', company: 'BuildRight Infrastructure', img: 'https://placehold.co/320x380/061226/c9a84c?text=MO' },
]

export default function Speakers() {
  return (
    <section id="speakers" className="py-28 bg-gradient-to-b from-white dark:from-navy-950 to-gray-50 dark:to-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="gold-line" />
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">Featured Speakers</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne">
            Voices that <span className="italic text-gold-500">move</span> markets.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {speakers.map((s, i) => (
            <div
              key={i}
              className="reveal group cursor-pointer"
              style={{ transitionDelay: `${(i % 4) * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-navy-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="mt-4 border-l-2 border-gold-500/40 pl-3 group-hover:border-gold-500 transition-colors duration-300">
                <p className="font-display text-lg font-semibold text-gray-900 dark:text-champagne leading-tight">{s.name}</p>
                <p className="font-body text-gold-500/80 text-xs mt-0.5">{s.title}</p>
                <p className="font-body text-gray-800 dark:text-champagne/40 text-xs">{s.company}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 reveal">
          <p className="font-body text-gray-800 dark:text-champagne/40 text-sm">
            More speakers to be announced · <a href="#register" className="text-gold-500 hover:underline">Register to be notified</a>
          </p>
        </div>
      </div>
    </section>
  )
}
