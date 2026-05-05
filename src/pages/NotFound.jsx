import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: 'radial-gradient(ellipse at center, #061226 0%, #040d1a 100%)' }}
    >
      {/* Decorative corners */}
      <div className="absolute top-16 left-8 w-12 h-12 border-t border-l border-gold-500/30" />
      <div className="absolute top-16 right-8 w-12 h-12 border-t border-r border-gold-500/30" />
      <div className="absolute bottom-16 left-8 w-12 h-12 border-b border-l border-gold-500/30" />
      <div className="absolute bottom-16 right-8 w-12 h-12 border-b border-r border-gold-500/30" />

      <p className="font-display text-[8rem] md:text-[12rem] font-light text-gold-500/10 leading-none select-none">
        404
      </p>
      <div className="-mt-8">
        <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">Page Not Found</p>
        <h1 className="font-display text-4xl md:text-5xl font-light text-gray-900 dark:text-champagne mb-6">
          This room doesn't exist.
        </h1>
        <p className="font-body text-gray-800 dark:text-champagne/40 text-sm mb-10 max-w-sm mx-auto leading-relaxed">
          The page you're looking for has moved or never existed. Head back to the conference.
        </p>
        <Link
          to="/"
          className="inline-block bg-gold-500 hover:bg-gold-400 text-navy-950 font-body font-semibold text-sm px-10 py-4 tracking-widest uppercase transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
