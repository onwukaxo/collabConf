import React from 'react'

const sliderLogos = [
  { name: 'Outpost Health', src: 'https://placehold.co/180x60/transparent/c9a84c?text=OUTPOST' },
  { name: 'Pennee', src: 'https://placehold.co/180x60/transparent/c9a84c?text=PENNEE' },
  { name: 'SeamlessHR', src: 'https://placehold.co/180x60/transparent/c9a84c?text=SEAMLESS+HR' },
  { name: 'Squad', src: 'https://placehold.co/180x60/transparent/c9a84c?text=SQUAD' },
  { name: 'ProvidusBank', src: 'https://placehold.co/180x60/transparent/c9a84c?text=PROVIDUS' },
  { name: 'Oval', src: 'https://placehold.co/180x60/transparent/c9a84c?text=OVAL' },
  { name: 'Gameporte', src: 'https://placehold.co/180x60/transparent/c9a84c?text=GAMEPORTE' },
  { name: 'Dillali', src: 'https://placehold.co/180x60/transparent/c9a84c?text=DILLALI' },
  { name: 'Monapp', src: 'https://placehold.co/180x60/transparent/c9a84c?text=MONAPP' },
]

export default function PartnerSlider() {
  // Duplicate array carefully to ensure seamless continuous looping behavior
  const rollingLogos = [...sliderLogos, ...sliderLogos]

  return (
    <div className="w-full py-10 bg-white dark:bg-navy-950 border-t border-b border-gray-100 dark:border-white/5 overflow-hidden flex relative">
      {/* Gradient fade edges for smooth entrance/exit */}
      <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white dark:from-navy-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white dark:from-navy-950 to-transparent z-10 pointer-events-none" />
      
      {/* Container must be wide enough to physically slide without squishing */}
      <div className="flex w-max animate-marquee pointer-events-none">
        {rollingLogos.map((logo, index) => (
          <div key={index} className="flex items-center justify-center px-10 md:px-16 min-w-[200px] md:min-w-[250px]">
            <img 
              src={logo.src} 
              alt={logo.name} 
              className="h-10 sm:h-12 md:h-16 lg:h-18 object-contain opacity-60 grayscale" 
            />
          </div>
        ))}
      </div>
    </div>
  )
}
