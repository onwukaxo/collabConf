import { useState } from 'react'

const faqs = [
  {
    q: 'Where is Collabo Conference 2026 taking place?',
    a: 'Collabo 2026 (AKA Akugbe) will be held at the prestigious Victor Uwaifo Creative Hub in Benin City, Edo State, Nigeria.',
  },
  {
    q: 'What does registration include?',
    a: 'Your registration includes access to our intensive 1 Power Day of programming, including keynotes, investor panels, high-impact deal rooms, lunch, and the exclusive networking reception.',
  },
  {
    q: 'How can my company become a sponsor?',
    a: 'To receive our Sponsorship Deck, please email collaboconference@gmail.com or reach us through any of the numbers provided on the contact page.',
  },
  {
    q: 'Is the event open to international attendees?',
    a: 'Absolutely. Collabo 2026 welcomes investors and innovators from across Africa and beyond. We will provide support letters for visa applications upon request to ensure seamless travel to Edo State.',
  },
  {
    q: 'Will sessions be recorded or streamed online?',
    a: 'Selected sessions will be available to registered attendees after the event. There is no live virtual attendance option for Collabo 2026 — this is an in-person, high-contact experience by design tightly focused on deal-making.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-28 bg-gray-50 dark:bg-gradient-to-b dark:from-[#040d1a] dark:to-[#061226]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="gold-line" />
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">FAQs</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne">
            Common <span className="italic text-gold-500">questions.</span>
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="reveal border border-gray-200 dark:border-white/8 hover:border-gold-500/25 transition-all duration-300"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-body text-gray-800 dark:text-champagne/80 text-sm font-medium leading-snug">{f.q}</span>
                <span
                  className={`shrink-0 w-6 h-6 border border-gold-500/40 flex items-center justify-center text-gold-500 transition-transform duration-300 ${
                    open === i ? 'rotate-45' : ''
                  }`}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="font-body text-gray-800 dark:text-champagne/50 text-sm px-6 pb-6 leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
