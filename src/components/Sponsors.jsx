const partners = [
  { name: 'Outpost Health', img: 'https://placehold.co/180x60/transparent/c9a84c?text=OUTPOST' },
  { name: 'Pennee', img: 'https://placehold.co/180x60/transparent/c9a84c?text=PENNEE' },
  { name: 'SeamlessHR', img: 'https://placehold.co/180x60/transparent/c9a84c?text=SEAMLESS+HR' },
  { name: 'Squad', img: 'https://placehold.co/180x60/transparent/c9a84c?text=SQUAD' },
  { name: 'ProvidusBank', img: 'https://placehold.co/180x60/transparent/c9a84c?text=PROVIDUSBANK' },
  { name: 'Oval', img: 'https://placehold.co/180x60/transparent/c9a84c?text=OVAL' },
  { name: 'Gameporte', img: 'https://placehold.co/180x60/transparent/c9a84c?text=GAMEPORTE' },
  { name: 'Dillali', img: 'https://placehold.co/180x60/transparent/c9a84c?text=DILLALI' },
  { name: 'Monapp', img: 'https://placehold.co/180x60/transparent/c9a84c?text=MONAPP' },
]

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-28 bg-gradient-to-b from-gray-50 dark:from-navy-900 to-white dark:to-navy-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="gold-line" />
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">Our Network</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne">
            Partners &amp; <span className="italic text-gold-500">Sponsors.</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10 items-center reveal">
          {partners.map((s, i) => (
            <div
              key={i}
              className="border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-8 md:px-12 py-6 hover:border-gold-500/40 transition-all duration-300 cursor-pointer rounded-sm shadow-sm hover:shadow-lg"
            >
              <img src={s.img} alt={s.name} className="h-10 md:h-12 object-contain opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 reveal border border-gray-200 dark:border-gold-500/20 p-10 text-center bg-gradient-to-br from-gray-100 dark:from-navy-800/30 to-white dark:to-navy-900">
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-3">Partner With Us</p>
          <h3 className="font-display text-3xl md:text-4xl font-light text-gray-900 dark:text-champagne mb-4">
            Become a <span className="italic text-gold-500">sponsor.</span>
          </h3>
          <p className="font-body text-gray-800 dark:text-champagne/50 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
            Position your brand in front of 500+ high-net-worth investors, developers, and decision-makers globally!
          </p>
          <a
            href="mailto:sponsors@thecollaborconf.com"
            className="inline-block border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-navy-950 font-body text-sm px-8 py-3 tracking-widest uppercase transition-all duration-300"
          >
            Request Sponsorship Deck
          </a>
        </div>
      </div>
    </section>
  )
}
