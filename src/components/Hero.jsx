import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const stampRef = useRef(null)
  const [stampStyle, setStampStyle] = useState({})

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!stampRef.current) return
      const stamp = stampRef.current
      const rect = stamp.getBoundingClientRect()
      
      // Calculate coordinates relative to stamp center
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const deltaX = (e.clientX - centerX) / 28
      const deltaY = (e.clientY - centerY) / 28
      
      // Smoothly tilt stamp towards the cursor
      setStampStyle({
        transform: `translate(${deltaX}px, ${deltaY}px) rotate(${-8 + deltaX / 2.5}deg) scale(1.02)`,
        boxShadow: `${-deltaX}px ${-deltaY}px 0 rgba(21, 19, 16, 0.15)`,
        transition: 'transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.1s ease',
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative px-4 md:px-7 py-9 md:py-7 border-b-[1.5px] border-ink grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-12 bg-paper">
      {/* Left Column (Lead story) */}
      <div className="flex flex-col justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-4 flex gap-3.5 items-center select-none">
            <span className="text-vermillion animate-pulse">•</span> Lead story · Spring edition · 086 pp.
          </div>
          
          <h1 className="font-sans font-extrabold text-[54px] sm:text-[76px] lg:text-[96px] leading-[0.88] tracking-[-0.05em] text-ink mb-6">
            We build <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">unreasonably</span><br />
            <span className="inline-block bg-ink text-paper px-2 md:px-3 py-1 font-sans font-black tracking-[-0.04em] transform rotate-[-1.5deg] scale-[0.98] origin-left">
              smart
            </span> websites &amp;<br />
            the <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">agents</span> behind them.
          </h1>

          <p className="max-w-[48ch] text-[17px] md:text-[19px] leading-[1.48] text-ink-soft mb-8">
            <strong className="text-ink font-semibold">Aumatix Solutions</strong> is an elite web, AI and automation studio in Pakistan.
            We design like editors and ship like engineers — delivering crisp, premium digital products and always-on intelligent agents one release at a time.
          </p>
        </div>

        {/* Studio Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-rule-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft select-none">
          <div>
            <b className="text-ink font-semibold block">Est.</b>
            2021
          </div>
          <div>
            <b className="text-ink font-semibold block">Team</b>
            6 humans · ∞ agents
          </div>
          <div>
            <b className="text-ink font-semibold block">Booking</b>
            Jul → Sep 2026
          </div>
          <div>
            <b className="text-ink font-semibold block">Reply time</b>
            ≤ 24 hours
          </div>
        </div>
      </div>

      {/* Right Column (Field illustrations and pulling-quotes) */}
      <div className="lg:border-l-[1.5px] lg:border-ink lg:pl-10 relative flex flex-col justify-between gap-6">
        {/* Wobble Stamp */}
        <div
          ref={stampRef}
          style={stampStyle}
          className="absolute -right-3 -top-5 w-32 h-32 rounded-full border-[1.5px] border-vermillion text-vermillion flex flex-col items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] leading-tight text-center bg-paper rotate-[-8deg] shadow-sm select-none z-10 stamp-active pointer-events-none"
        >
          In good<br />standing<br />
          <span className="font-sans font-black text-2.5xl tracking-[-0.04em] my-0.5 text-vermillion">
            A+
          </span>
          since '21
        </div>

        {/* Editorial notes and visuals */}
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft mb-2 select-none">
            Fig. 01 — Field notes from the workshop
          </div>
          
          {/* Beautiful vector style graphic representing digital architecture */}
          <div className="placeholder-box ph-tint" data-label="Hero · Studio Workshop v3">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 180 L200 40 L350 180 Z" stroke="var(--ink)" strokeWidth="1.5" />
              <line x1="50" y1="180" x2="350" y2="180" stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx="200" cy="40" r="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx="200" cy="40" r="4" fill="var(--accent)" />
              <circle cx="90" cy="140" r="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx="310" cy="140" r="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
              <line x1="200" y1="40" x2="90" y2="140" stroke="var(--ink)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="200" y1="40" x2="310" y2="140" stroke="var(--ink)" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </div>
        </div>

        <div className="mt-4">
          <p className="serif italic text-[26px] md:text-[29px] leading-[1.2] text-ink relative">
            <span className="text-vermillion text-[1.4em] leading-[0] align-[-0.2em] mr-[0.05em] font-normal select-none">“</span>
            Treat every product like a magazine: a strong cover, a confident voice, and pages worth re-reading.
            <span className="text-vermillion text-[1.4em] leading-[0] align-[-0.38em] ml-[0.04em] font-normal select-none">”</span>
          </p>
          <p className="font-mono text-[11px] text-ink-soft uppercase tracking-[0.14em] mt-3">
            — Editorial note from the studio
          </p>
        </div>
      </div>
    </section>
  )
}
