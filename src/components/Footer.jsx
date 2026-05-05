import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Register', href: '/register' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-navy-950 border-t border-gray-200 dark:border-white/8">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/">
              <img src="/images/tcc_logo_light.png" alt="Collabo Conference Logo" className="h-16 w-auto mb-4 block dark:hidden" />
              <img src="/images/tcc_logo_dark.png" alt="Collabo Conference Logo" className="h-16 w-auto mb-4 hidden dark:block" />
            </Link>
            <p className="font-body text-gray-800 dark:text-champagne/40 text-sm leading-relaxed">
              Unity in Purpose • Collaboration in Action. Edo State, Nigeria. 1st July 2026.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-5">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="font-body text-gray-800 dark:text-champagne/60 hover:text-gold-400 text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-5">Contact</p>
            <div className="space-y-3">
              <p className="font-body text-gray-800 dark:text-champagne/60 text-sm">
                <a href="mailto:collaboconference@gmail.com" className="hover:text-gold-400 transition-colors">
                  collaboconference@gmail.com
                </a>
              </p>
              <p className="font-body text-gray-800 dark:text-champagne/60 text-sm">
                <a href="tel:+2349125663962" className="hover:text-gold-400 transition-colors">
                  +234 912 566 3962
                </a>
              </p>
              <p className="font-body text-gray-800 dark:text-champagne/60 text-sm">
                <a href="tel:+2348105040052" className="hover:text-gold-400 transition-colors">
                  +234 810 504 0052
                </a>
              </p>
              {/* <div className="flex gap-3 mt-4">
                {['X', 'LinkedIn', 'IG'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-9 h-9 border border-gray-200 dark:border-white/10 hover:border-gold-500/50 flex items-center justify-center font-body text-xs text-gray-800 dark:text-champagne/50 hover:text-gold-400 transition-all duration-300"
                  >
                    {s}
                  </a>
                ))}
              </div> */}
            </div>
          </div>
        </div>

        <div className="gold-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-gray-800 dark:text-champagne/25 text-xs">
            © {new Date().getFullYear()} Collabo Conference AKA Akugbe. All rights reserved.
          </p>
          <p className="font-body text-gray-800 dark:text-champagne/25 text-xs">
            Together, we build. Together, we grow.
          </p>
        </div>
      </div>
    </footer>
  )
}
