import { useState } from 'react'

export default function Team() {
  const [hoveredClient, setHoveredClient] = useState(null)

  const processSteps = [
    {
      week: "Week 1",
      num: "i",
      title: "Read the room.",
      desc: "We start by interviewing the people closest to the actual operational problems — not looking at corporate slide decks. You leave this call with a dense one-page brief, not a 30-page duplicate document."
    },
    {
      week: "Week 2–3",
      num: "ii",
      title: "Make the cover.",
      desc: "Direction first, outlined in two visual paths. We commit to a primary one in week three and ruthlessly trim the secondary. No infinite design loops, no committee decisions."
    },
    {
      week: "Week 3–7",
      num: "iii",
      title: "Write the pages.",
      desc: "Design prototypes and codebase files move in the exact same workspace. You ship to a real live domain in week four and review functional interfaces, not static PDFs, every Friday."
    },
    {
      week: "Week 7+",
      num: "iv",
      title: "Print & tend.",
      desc: "Launch time, accompanied by a 30-day comprehensive care window. Retainers handle copy upgrades, speed checks, and agent fine-tuning so your system quietly keeps earning rent."
    }
  ]

  const founders = [
    {
      name: "Huzaifah",
      role: "Co-Founder & Developer",
      bio: "Computer Science graduate from UET Taxila (2022–2026) with 4+ years of experience in full stack development, Python, ML/NLP, and database engineering. Specializes in designing robust React frontends and fine-tuning AI agents.",
      skills: ["React / Next.js", "Python & ML", "Node.js", "AI Agents", "Automations", "NLP Engine"],
      github: "https://github.com/Huzaifah-Analyst",
      fiverr: "https://www.fiverr.com/huzaifah273",
      tagline: "“Code like an engineer, measure like an economist.”"
    },
    {
      name: "Affan",
      role: "Co-Founder & Operations Lead",
      bio: "Frontend developer and administrative operations specialist. Orchestrates client scoping pipelines, ensures timeline compliance, and acts as the principal communication bridge with zero operational surprises.",
      skills: ["Frontend Scoping", "Client Relations", "UI/UX Aesthetics", "Project Logistics", "Ops Strategy"],
      linkedin: "#",
      tagline: "“No scope bloat, no delayed deadlines. Just clean execution.”"
    }
  ]

  const clients = [
    { name: "Hessen & Co.", cat: "fintech" },
    { name: "Vesper Grids", cat: "climate" },
    { name: "Folio Paper", cat: "dtc" },
    { name: "Northwind", cat: "logistics" },
    { name: "Sable Studio", cat: "arch." },
    { name: "Quill Health", cat: "med-tech" },
    { name: "Halcyon Brew", cat: "cpg" },
    { name: "Marigold Bank", cat: "fintech" },
    { name: "Pebble Labs", cat: "research" },
    { name: "Tessera AI", cat: "saas" },
    { name: "Otto & Sons", cat: "e-com" },
    { name: "Civic Atlas", cat: "govtech" },
    { name: "Plum Editions", cat: "publishing" },
    { name: "Workshop 22", cat: "industrial" },
    { name: "Bramble & Co.", cat: "hospitality" },
    { name: "Northstar Ed", cat: "edtech" },
    { name: "Indigo Freight", cat: "logistics" },
    { name: "Heron Health", cat: "biotech" },
    { name: "Lumen Optics", cat: "hardware" },
    { name: "Cobalt Civic", cat: "nonprofit" },
    { name: "Coriander Co.", cat: "food" },
    { name: "Brass & Vellum", cat: "luxury" },
    { name: "Tide House", cat: "nonprofit" },
    { name: "+ 81 more", cat: "see full list" }
  ]

  return (
    <div id="team">
      {/* ============ SECTION 1: PROCESS ============ */}
      <div id="process" className="px-4 md:px-7 pt-12 pb-4.5 border-b-[1.5px] border-ink grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-end bg-paper select-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermillion font-medium">
          § 03 — Process
        </span>
        <h2 className="font-sans font-black text-4xl sm:text-[54px] lg:text-[76px] tracking-[-0.045em] leading-[0.92] text-ink">
          Four moves, <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">in order.</span>
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          Roughly six to twelve weeks
        </span>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b-[1.5px] border-ink divide-y-[1.5px] sm:divide-y-0 sm:divide-x-[1.5px] divide-ink bg-paper select-none">
        {processSteps.map((step, idx) => (
          <div key={idx} className="p-6 relative flex flex-col justify-between min-h-[280px]">
            <span className="absolute right-4.5 top-5.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft border border-ink px-2.5 py-0.5 rounded-full">
              {step.week}
            </span>
            <div className="serif italic text-[84px] leading-none text-vermillion tracking-[-0.04em] mb-4 mt-2">
              {step.num}
            </div>
            <div>
              <h4 className="font-sans font-extrabold text-[22px] leading-tight tracking-[-0.025em] text-ink mb-2">
                {step.title}
              </h4>
              <p className="text-[13.5px] leading-[1.48] text-ink-soft">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ============ SECTION 2: FOUNDERS (ON THE MASTHEAD) ============ */}
      <div id="founders" className="px-4 md:px-7 pt-12 pb-4.5 border-b-[1.5px] border-ink grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-end bg-paper select-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermillion font-medium">
          § 04 — Founders
        </span>
        <h2 className="font-sans font-black text-4xl sm:text-[54px] lg:text-[76px] tracking-[-0.045em] leading-[0.92] text-ink">
          The <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">editors</span> at the desk.
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          Active publishers
        </span>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 border-b-[1.5px] border-ink divide-y-[1.5px] md:divide-y-0 md:divide-x-[1.5px] divide-ink bg-paper">
        {founders.map((fd, idx) => (
          <article key={idx} className="p-6 md:p-8 flex flex-col justify-between gap-8 hover:bg-paper-2 transition-colors duration-200">
            <div>
              {/* Header block */}
              <div className="flex justify-between items-start gap-4 mb-4 select-none">
                <div>
                  <h3 className="font-sans font-black text-[32px] md:text-[38px] leading-none text-ink tracking-tight">
                    {fd.name}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-vermillion font-semibold block mt-1.5">
                    {fd.role}
                  </span>
                </div>

                {/* Social Links */}
                <div className="flex gap-2">
                  {fd.github && (
                    <a
                      href={fd.github}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded border border-ink flex items-center justify-center font-mono text-[10px] uppercase font-bold text-ink hover:bg-ink hover:text-paper transition-all select-none"
                    >
                      GH
                    </a>
                  )}
                  {fd.fiverr && (
                    <a
                      href={fd.fiverr}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded border border-ink flex items-center justify-center font-mono text-[10px] uppercase font-bold text-ink hover:bg-ink hover:text-paper transition-all select-none"
                    >
                      FI
                    </a>
                  )}
                  {fd.linkedin && (
                    <a
                      href={fd.linkedin}
                      className="w-7 h-7 rounded border border-ink flex items-center justify-center font-mono text-[10px] uppercase font-bold text-ink hover:bg-ink hover:text-paper transition-all select-none"
                    >
                      LN
                    </a>
                  )}
                </div>
              </div>

              {/* Tagline */}
              <p className="serif italic text-[20px] md:text-[22px] leading-tight text-ink mb-4 select-none">
                {fd.tagline}
              </p>

              {/* Biography */}
              <p className="text-[14px] leading-[1.5] text-ink-soft max-w-[48ch] mb-6">
                {fd.bio}
              </p>
            </div>

            {/* Core Skills tags */}
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft block mb-3.5 select-none">
                Core Specialties
              </span>
              <div className="flex flex-wrap gap-1.5 select-none">
                {fd.skills.map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="font-mono text-[10px] uppercase tracking-[0.08em] border border-ink px-2.5 py-0.5 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ============ SECTION 3: CLIENT ROLL ============ */}
      <div id="clients" className="px-4 md:px-7 pt-12 pb-4.5 border-b-[1.5px] border-ink grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-end bg-paper select-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermillion font-medium">
          § 05 — Trust Network
        </span>
        <h2 className="font-sans font-black text-4xl sm:text-[54px] lg:text-[76px] tracking-[-0.045em] leading-[0.92] text-ink">
          People we've made <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">things</span> with.
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          24 of 104 partners
        </span>
      </div>

      <section className="grid grid-cols-2 md:grid-cols-4 border-b-[1.5px] border-ink bg-paper divide-y-[0.5px] divide-x-[0.5px] divide-rule-2 border-l border-r border-ink select-none">
        {clients.map((c, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHoveredClient(idx)}
            onMouseLeave={() => setHoveredClient(null)}
            className="px-5 py-4 flex justify-between items-baseline gap-2 transition-colors duration-150 hover:bg-ink hover:text-paper cursor-pointer"
          >
            <span className="font-sans font-bold text-[18px] md:text-[20px] tracking-tight leading-none">
              {c.name}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft group-hover:text-paper opacity-75">
              {c.cat}
            </span>
          </div>
        ))}
      </section>
    </div>
  )
}
