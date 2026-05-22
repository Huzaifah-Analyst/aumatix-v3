import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('API submission failed')
      setSent(true)
      setForm({ name: '', email: '', service: '', message: '' })
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please write directly to huzaifahnaseer377@gmail.com')
    } finally {
      setLoading(false)
    }
  }

  const services = [
    "Website Design & Development",
    "AI Agent / Chatbot",
    "Business Automation",
    "Custom Bot Development",
    "ML / NLP Solution",
    "Lead Generation Tool",
    "Other"
  ]

  return (
    <section id="contact" className="px-4 md:px-7 py-16 md:py-20 bg-ink text-paper relative border-b-[1.5px] border-ink select-none">
      {/* Title */}
      <h2 className="font-sans font-black text-[54px] sm:text-[84px] lg:text-[140px] leading-[0.85] tracking-[-0.055em] mb-12">
        Got a <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">strange</span><br />
        project? <span className="text-transparent" style={{ WebkitTextStroke: '1.5px var(--paper)' }}>file it</span> with us.
      </h2>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 pt-8 border-t border-[#f3ecde33]">
        {/* Left Side: Editorial Office Directives */}
        <div className="lg:col-span-2 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3ecde88] block mb-2">
                Editorial Office
              </b>
              <p className="text-[14px] leading-[1.5] text-[#f3ecdecc]">
                Aumatix Solutions Ltd.<br />
                Rawalpindi / Islamabad<br />
                Pakistan
              </p>
            </div>

            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3ecde88] block mb-2">
                Direct lines
              </b>
              <div className="space-y-1.5">
                <a href="mailto:huzaifahnaseer377@gmail.com" className="block text-[15px] font-sans font-bold text-paper hover:text-vermillion transition-colors">
                  huzaifahnaseer377@gmail.com
                </a>
                <a href="https://wa.me/923361510430" target="_blank" rel="noreferrer" className="block text-[15px] font-sans font-bold text-paper hover:text-vermillion transition-colors">
                  +92 336 151 0430 (WhatsApp)
                </a>
                <a href="https://www.fiverr.com/huzaifah273" target="_blank" rel="noreferrer" className="block text-[15px] font-sans font-bold text-paper hover:text-vermillion transition-colors">
                  fiverr.com/huzaifah273
                </a>
              </div>
            </div>

            <div>
              <b className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3ecde88] block mb-2">
                Currently booking
              </b>
              <p className="text-[14px] leading-[1.5] text-[#f3ecdecc]">
                July — September 2026<br />
                2 slots open, one for retainer.<br />
                Replies sent within 24 hours.
              </p>
            </div>
          </div>

          {/* Quick trust notes */}
          <div className="border border-[#f3ecde33] p-5 rounded max-w-sm">
            <h4 className="font-sans font-bold text-[16px] text-paper mb-3">Why Aumatix?</h4>
            <div className="space-y-2">
              {[
                "Free consultation — no obligations",
                "Transparent upfront pricing quotes",
                "Verified Level 2 Fiverr agency team",
                "$4K+ earned, 10+ projects delivered",
                "Pakistan-based, globally responsive"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-vermillion mt-1.5 flex-shrink-0" />
                  <span className="text-[13px] text-[#f3ecdeaa]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Dispatch Form */}
        <div className="lg:col-span-3">
          <div className="bg-[#1c1914] border border-[#f3ecde33] p-6 md:p-8 rounded shadow-lg">
            {sent ? (
              <div className="text-center py-12 select-none">
                <span className="text-5xl block mb-4">📬</span>
                <h3 className="font-sans font-extrabold text-[24px] text-paper mb-2">
                  Dispatch Filed!
                </h3>
                <p className="text-[14px] text-[#f3ecdeaa]">
                  Your project inquiry has been securely routed. We will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#f3ecde88] mb-2">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded text-sm bg-ink border border-[#f3ecde44] text-paper placeholder-[#f3ecde44] focus:border-vermillion focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#f3ecde88] mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 rounded text-sm bg-ink border border-[#f3ecde44] text-paper placeholder-[#f3ecde44] focus:border-vermillion focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#f3ecde88] mb-2">
                    Service Required
                  </label>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 rounded text-sm bg-ink border border-[#f3ecde44] text-paper focus:border-vermillion focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="text-[#f3ecde88]">Select a service...</option>
                    {services.map((s, idx) => (
                      <option key={idx} value={s} className="text-paper bg-ink">{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#f3ecde88] mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What do you want to build? Tell us your budget & timeline expectations."
                    className="w-full px-4 py-3 rounded text-sm bg-ink border border-[#f3ecde44] text-paper placeholder-[#f3ecde44] focus:border-vermillion focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded bg-vermillion text-paper font-sans font-extrabold text-[16px] tracking-wide uppercase hover:bg-[#c23211] active:translate-y-[1px] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md flex items-center justify-center gap-2"
                >
                  {loading ? 'Routing Dispatch...' : 'Send Project Inquiry →'}
                </button>

                {error && (
                  <p className="text-xs text-center text-red-500 font-mono mt-2">{error}</p>
                )}

                <p className="text-[11px] text-center text-[#f3ecde77] font-mono leading-relaxed mt-2 select-none">
                  Fully verified routing · Free consultations · Zero commitments
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
