import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  {
    id: 'agenda',
    tag: 'Event Schedule',
    title: '1 Power Day. Unmatched Insights.',
    description: 'Every conversation here is engineered to move capital, forge partnerships, and rethink possibilities.',
    linkTo: '/agenda',
    linkText: 'View full agenda',
    bgClass: 'bg-white dark:bg-navy-800',
    images: []
  },
  {
    id: 'venue',
    tag: 'The Venue',
    title: 'Victor Uwaifo Creative Hub',
    description: 'A premium space designed for Akugbe — Unity in Purpose, Collaboration in Action.',
    linkTo: '/about',
    linkText: 'Learn about the vision',
    bgClass: 'bg-gray-100 dark:bg-navy-800',
    images: [
      'https://placehold.co/300x200/061226/c9a84c?text=Creative+Hub'
    ]
  }
]

export default function HomeCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden w-full h-[600px] flex items-center justify-center reveal">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex flex-col items-center justify-center text-center px-6 ${slide.bgClass} ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
          
          <div className="relative z-20 max-w-4xl mx-auto">
            <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">
              {slide.tag}
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-light text-gray-900 dark:text-champagne mb-6 leading-tight">
              {slide.title}
            </h2>
            <p className="font-body text-gray-800 dark:text-champagne/70 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10">
              {slide.description}
            </p>

            {slide.images && slide.images.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 mb-10">
                {slide.images.map((img, i) => (
                  <img key={i} src={img} alt="highlight visual" className="object-cover rounded border border-gold-500/20" />
                ))}
              </div>
            )}

            <Link
              to={slide.linkTo}
              className="inline-block border border-gold-500/50 hover:border-gold-500 text-gold-400 hover:text-gold-500 hover:bg-gold-500/10 font-body text-sm px-8 py-3 tracking-widest uppercase transition-all duration-300"
            >
              {slide.linkText}
            </Link>
          </div>
        </div>
      ))}

      {/* Controls */}
      <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current ? 'bg-gold-500 scale-125' : 'bg-champagne/20 hover:bg-champagne/40'
            }`}
          />
        ))}
      </div>
      
      {/* Arrow controls left/right */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 text-gray-800 dark:text-champagne/30 hover:text-gold-500 transition-colors"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      
      <button
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 text-gray-800 dark:text-champagne/30 hover:text-gold-500 transition-colors"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </section>
  )
}
