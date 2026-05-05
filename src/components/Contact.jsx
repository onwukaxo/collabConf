import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="contact" className="py-28 bg-white dark:bg-navy-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="gold-line" />
          <p className="font-body text-gold-500 tracking-[0.3em] uppercase text-xs mb-4">Get In Touch</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-gray-900 dark:text-champagne">
            Let's <span className="italic text-gold-500">talk.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div className="reveal space-y-8">
            <div>
              <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-3">Email</p>
              <a href="mailto:collaboconference@gmail.com" className="font-body text-gray-900 dark:text-champagne hover:text-gold-400 transition-colors text-sm">
                collaboconference@gmail.com
              </a>
            </div>
            {/* <div>
              <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-3">Sponsorship</p>
              <a href="mailto:sponsors@thecollaborconf.com" className="font-body text-gray-900 dark:text-champagne hover:text-gold-400 transition-colors text-sm">
                sponsors@thecollaborconf.com
              </a>
            </div> */}
            <div>
              <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-3">Phone</p>
              <a href="tel:+2349125663962" className="font-body text-gray-900 dark:text-champagne hover:text-gold-400 transition-colors text-sm">
                +234 912 566 3962
              </a>
              <p className="text-sm text-gray-800 dark:text-champagne/60">
              <a href="tel:+2348105040052" className="font-body text-gray-900 dark:text-champagne hover:text-gold-400 transition-colors text-sm">
                +234 810 50 40 052
              </a>
              </p>
            </div>

            <div className="gold-divider" />

            <div>
              <p className="font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-3">Venue</p>
              <p className="font-body text-gray-800 dark:text-champagne/60 text-sm leading-relaxed">
                Victor Uwaifo Creative Hub<br />
                Airport Road<br />
                Benin City, Edo State, Nigeria
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="reveal">
            {sent ? (
              <div className="border border-gold-500/30 p-10 text-center h-full flex flex-col items-center justify-center">
                <p className="font-display text-3xl text-gray-900 dark:text-champagne mb-3">Message received.</p>
                <p className="font-body text-gray-800 dark:text-champagne/40 text-sm">We'll get back to you within 48 hours.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {[
                  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-2">{f.label}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="w-full bg-gray-50 dark:bg-navy-900 border border-gray-200 dark:border-white/10 focus:border-gold-500 text-gray-900 dark:text-champagne font-body text-sm px-4 py-3 outline-none transition-colors placeholder-gray-400 dark:placeholder-champagne/20"
                    />
                  </div>
                ))}
                <div>
                  <label className="block font-body text-gray-800 dark:text-champagne/40 text-xs tracking-widest uppercase mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    rows={5}
                    className="w-full bg-gray-50 dark:bg-navy-900 border border-gray-200 dark:border-white/10 focus:border-gold-500 text-gray-900 dark:text-champagne font-body text-sm px-4 py-3 outline-none transition-colors placeholder-gray-400 dark:placeholder-champagne/20 resize-none"
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !form.name || !form.email || !form.message}
                  className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-40 disabled:cursor-not-allowed text-navy-950 font-body font-semibold text-sm py-4 tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending…
                    </>
                  ) : 'Send Message'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
