import { useState } from 'react'

const agenda = {
  'Day 1': {
    date: 'May 30, 2026',
    theme: 'Capital & Markets',
    sessions: [
      { time: '8:00 AM', title: 'Registration & Networking Breakfast', speaker: '', type: 'break' },
      { time: '9:30 AM', title: 'Opening Keynote: The State of African Real Estate', speaker: 'Amara Okonkwo', type: 'keynote' },
      { time: '10:30 AM', title: 'Panel: Institutional Capital & the African Property Market', speaker: 'David Mensah, Funke Adeyemi, Marcus Oyelaran', type: 'panel' },
      { time: '12:00 PM', title: 'Lunch & Curated Networking', speaker: '', type: 'break' },
      { time: '2:00 PM', title: 'Masterclass: Structuring Real Estate Funds for African Investors', speaker: 'Charles Eze', type: 'masterclass' },
      { time: '3:30 PM', title: 'Fireside Chat: PropTech & The Future of Property Transactions', speaker: 'Funke Adeyemi', type: 'fireside' },
      { time: '5:00 PM', title: 'Evening Cocktail Reception', speaker: '', type: 'break' },
    ],
  },
  'Day 2': {
    date: 'May 31, 2026',
    theme: 'Development & Deal Flow',
    sessions: [
      { time: '9:00 AM', title: 'Morning Briefing: Macro Outlook & Interest Rate Environment', speaker: 'Ngozi Obi-Williams', type: 'keynote' },
      { time: '10:00 AM', title: 'Panel: Affordable Housing — Challenges & Scalable Solutions', speaker: 'Charles Eze, Tunde Fashola', type: 'panel' },
      { time: '11:30 AM', title: 'Deal Showcase: Live Investment Pitches (3 Projects)', speaker: 'Selected Founders', type: 'showcase' },
      { time: '1:00 PM', title: 'Lunch & Investor Roundtables', speaker: '', type: 'break' },
      { time: '2:30 PM', title: 'Masterclass: Land Acquisition, Due Diligence & Title Integrity', speaker: 'Ifeoma Chibuike', type: 'masterclass' },
      { time: '4:00 PM', title: 'Workshop: Financial Modelling for Development Projects', speaker: 'Marcus Oyelaran', type: 'workshop' },
      { time: '6:00 PM', title: 'Gala Dinner & Awards Night', speaker: '', type: 'break' },
    ],
  },
  'Day 3': {
    date: 'June 1, 2026',
    theme: 'Strategy & Scale',
    sessions: [
      { time: '9:00 AM', title: 'Panel: Cross-Border Investment — Navigating Regulation', speaker: 'David Mensah, Ngozi Obi-Williams', type: 'panel' },
      { time: '10:30 AM', title: 'Fireside Chat: From Single Asset to Portfolio — Scale Stories', speaker: 'Tunde Fashola', type: 'fireside' },
      { time: '12:00 PM', title: 'Lunch & Final Networking', speaker: '', type: 'break' },
      { time: '1:30 PM', title: 'Roundtable: Policy Reform Priorities for the Real Estate Sector', speaker: 'Charles Eze + All Panelists', type: 'workshop' },
      { time: '3:00 PM', title: 'Closing Keynote: Building Generational Wealth Through Real Estate', speaker: 'Amara Okonkwo', type: 'keynote' },
      { time: '4:00 PM', title: 'Conference Close & Farewell Reception', speaker: '', type: 'break' },
    ],
  },
}

const typeBadge = {
  keynote: 'bg-gold-500/20 text-gold-400',
  panel: 'bg-blue-900/40 text-blue-300',
  masterclass: 'bg-purple-900/40 text-purple-300',
  fireside: 'bg-amber-900/40 text-amber-300',
  workshop: 'bg-emerald-900/40 text-emerald-300',
  showcase: 'bg-rose-900/40 text-rose-300',
  break: 'bg-white/5 text-gray-800 dark:text-champagne/40',
}

export default function Agenda() {
  const days = Object.keys(agenda)
  const [active, setActive] = useState(days[0])

  return (
    <section id="agenda" className="py-28 bg-white dark:bg-navy-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="gold-line" />
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">Programme</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne">
            Three days of <span className="italic text-gold-500">substance.</span>
          </h2>
        </div>

        {/* Tab buttons */}
        <div className="flex gap-2 mb-10 reveal border-b border-gray-200 dark:border-white/10">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActive(day)}
              className={`font-body text-sm tracking-widest uppercase px-6 py-3 transition-all duration-200 border-b-2 -mb-px ${
                active === day
                  ? 'border-gold-500 text-gold-400'
                  : 'border-transparent text-gray-800 dark:text-champagne/40 hover:text-gray-800 dark:text-champagne/70'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Day info */}
        <div className="mb-8 reveal">
          <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase">
            {agenda[active].date} &nbsp;·&nbsp; Theme: {agenda[active].theme}
          </p>
        </div>

        {/* Sessions */}
        <div className="space-y-3">
          {agenda[active].sessions.map((s, i) => (
            <div
              key={i}
              className={`reveal flex gap-4 md:gap-6 p-4 border border-gray-200 dark:border-white/5 hover:border-gold-500/20 transition-all duration-300 ${
                s.type === 'break' ? 'opacity-50' : ''
              }`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="w-20 shrink-0">
                <p className="font-body text-gold-500/80 text-xs font-medium">{s.time}</p>
              </div>
              <div className="flex-1">
                <p className="font-body text-gray-900 dark:text-champagne text-sm font-medium leading-snug">{s.title}</p>
                {s.speaker && (
                  <p className="font-body text-gray-800 dark:text-champagne/40 text-xs mt-1">{s.speaker}</p>
                )}
              </div>
              <div className="shrink-0">
                <span className={`font-body text-xs px-2 py-1 rounded-sm capitalize ${typeBadge[s.type]}`}>
                  {s.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
