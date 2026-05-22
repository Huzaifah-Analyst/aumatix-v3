import { useState, useEffect } from 'react'

export default function Header() {
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    // Dynamically format today's date in clinical/newspaper style
    const options = { day: 'numeric', month: 'long', year: 'numeric' }
    const formatted = new Date().toLocaleDateString('en-US', options)
    setCurrentTime(formatted)
  }, [])

  const tickerItems = [
    "Booking July → September 2026",
    "Two studio slots open",
    "Recent: Bennett Motor Werks redesign ships",
    "We answer email within 24 hours",
    "Reading list: Tufte · McLuhan · Margulis",
    "Volume 07 · Issue 24",
    "We do not do logo-only refreshes, sorry",
    "Based in Rawalpindi / Islamabad · Working Globally",
  ]

  return (
    <header className="relative z-50">
      {/* Masthead */}
      <div className="border-b-[1.5px] border-ink px-4 md:px-7 py-3.5 md:py-3 grid grid-cols-1 md:grid-cols-3 items-end gap-4 md:gap-6 bg-paper select-none">
        {/* Left Col */}
        <div className="text-[11px] leading-tight flex gap-6 items-end justify-center md:justify-start">
          <div>
            <b className="font-mono font-medium uppercase tracking-[0.08em] text-ink-soft block">Vol.</b>
            07 · No. 24
          </div>
          <div>
            <b className="font-mono font-medium uppercase tracking-[0.08em] text-ink-soft block">Issued</b>
            Rawalpindi, PK
          </div>
        </div>

        {/* Center Wordmark */}
        <div className="text-center">
          <h1 className="font-sans font-black text-4.5xl md:text-5.5xl tracking-[-0.04em] leading-[0.9] text-ink relative inline-block">
            Aumatix
            <sup className="text-[0.28em] align-top font-mono font-medium tracking-normal text-vermillion top-[0.1em] relative ml-[0.1em]">
              ™ ’26
            </sup>
          </h1>
        </div>

        {/* Right Col */}
        <div className="text-[11px] leading-tight flex gap-6 justify-center md:justify-end items-end">
          <div className="text-center md:text-left">
            <b className="font-mono font-medium uppercase tracking-[0.08em] text-ink-soft block">Filed</b>
            {currentTime || '22 May 2026'}
          </div>
          <div className="text-center md:text-left">
            <b className="font-mono font-medium uppercase tracking-[0.08em] text-ink-soft block">Status</b>
            Open · 2 slots
          </div>
        </div>
      </div>

      {/* Double line divider */}
      <div className="rule-double"></div>

      {/* Strap Navbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-4 md:px-7 py-2 border-b-[1.5px] border-ink font-mono text-[11px] uppercase tracking-[0.1em] bg-paper gap-2 select-none">
        <span className="text-ink-soft italic">“The trade paper of intelligent software.”</span>
        <nav className="flex gap-5 md:gap-6 font-semibold">
          <a href="#work" className="text-ink no-underline hover:text-vermillion relative transition-colors duration-200">
            Work
          </a>
          <a href="#services" className="text-ink no-underline hover:text-vermillion relative transition-colors duration-200">
            Services
          </a>
          <a href="#process" className="text-ink no-underline hover:text-vermillion relative transition-colors duration-200">
            Process
          </a>
          <a href="#team" className="text-ink no-underline hover:text-vermillion relative transition-colors duration-200">
            Team
          </a>
          <a href="#contact" className="text-ink no-underline hover:text-vermillion relative transition-colors duration-200">
            Contact
          </a>
        </nav>
        <span className="text-ink-soft hidden md:inline">Iss. 024 / 086</span>
      </div>

      {/* Ticker marquee */}
      <div className="border-b-[1.5px] border-ink bg-ink text-paper overflow-hidden select-none" aria-hidden="true">
        <div className="flex gap-12 whitespace-nowrap py-2 ticker-animation font-mono text-[12px] uppercase tracking-[0.12em]">
          {/* Double items for seamless marquee loop */}
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3.5">
              <span className="text-vermillion text-[9px]">•</span> {item}
            </span>
          ))}
        </div>
      </div>
    </header>
  )
}
