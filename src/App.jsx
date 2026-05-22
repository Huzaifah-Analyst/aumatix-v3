import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Work from './components/Work'
import Team from './components/Team'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper text-ink overflow-hidden pb-10">
      {/* Masthead, strap navigation and marquee announcements ticker */}
      <Header />

      {/* Main Newspaper Layout */}
      <main className="max-w-[1440px] mx-auto border-l-[1.5px] border-r-[1.5px] border-ink bg-paper shadow-lg my-0 md:my-4 relative z-10">
        
        {/* Section 0: Hero Block */}
        <Hero />

        {/* Section 1: Services */}
        <Services />

        {/* Section 2: Portfolio Case Studies */}
        <Work />

        {/* Section 3: Process, Team & Partners */}
        <Team />

        {/* Section 4: Contact Form Grid */}
        <Contact />

        {/* ============ COLOPHON / FOOTER ============ */}
        <footer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-7 py-5 bg-paper border-t-[1.5px] border-ink font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft select-none">
          <div>
            <b className="text-ink font-bold block mb-1">Set in</b>
            Bricolage Grotesque, Instrument Serif &amp; JetBrains Mono.
          </div>
          <div>
            <b className="text-ink font-bold block mb-1">Printed on</b>
            Cream paper · 250 gsm · digital.
          </div>
          <div>
            <b className="text-ink font-bold block mb-1">Issue No.</b>
            024 of an irregular series.
          </div>
          <div>
            <b className="text-ink font-bold block mb-1">© Aumatix 2026.</b>
            All rights, dispatches &amp; copy reserved.
          </div>
        </footer>

      </main>
    </div>
  )
}
