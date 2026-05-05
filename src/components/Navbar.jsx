import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 dark:bg-navy-950/95 backdrop-blur-sm border-b border-gold-500/20 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className={`flex items-center gap-2 ${(!scrolled && isHome) ? 'opacity-90' : 'opacity-100'}`}>
          <img src="/images/tcc_logo_light.png" alt="Collabo Conference Logo" className="h-10 w-auto block dark:hidden" />
          <img src="/images/tcc_logo_dark.png" alt="Collabo Conference Logo" className="h-10 w-auto hidden dark:block" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.href}
                className={`font-body text-sm ${(!scrolled && isHome) ? 'text-gray-100 dark:text-champagne/70' : 'text-gray-800 dark:text-champagne/70'} hover:text-gold-400 transition-colors tracking-widest uppercase`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/register"
          className="hidden md:inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-body font-semibold text-sm px-5 py-2.5 tracking-wide transition-all duration-300"
        >
          Register Now
        </Link>

        {/* Hamburger */}
        <button
          className={`md:hidden p-2 ${(!scrolled && isHome) ? 'text-gray-50 dark:text-champagne' : 'text-gray-900 dark:text-champagne'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-6 h-0.5 bg-current my-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-gray-900/98 dark:bg-navy-900/98 border-t border-gold-500/20`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                to={l.href}
                onClick={handleNavClick}
                className="block font-body text-gray-100 dark:text-champagne/80 hover:text-gold-400 tracking-widest uppercase text-sm py-1"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/register"
              onClick={handleNavClick}
              className="block bg-gold-500 text-navy-950 font-semibold text-sm px-5 py-3 text-center tracking-wide"
            >
              Register Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
