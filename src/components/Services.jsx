import { useState } from 'react'

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const servicesList = [
    {
      idx: "A.",
      type: "Six-week sprints",
      title: "Websites",
      subtitle: "that read, not just load.",
      desc: "Bespoke marketing sites, product interfaces, and editorial CMS platforms. Designed directly in the browser, written with copy that engages real humans, and built for measurable conversions.",
      bullets: [
        { label: "Brand → CMS", val: "4–6 wks" },
        { label: "Design tokens", val: "incl." },
        { label: "Pricing", val: "From $24k" },
      ],
      // Custom SVG representing desktop / browser
      svg: (
        <svg className="w-12 h-12 text-vermillion transition-transform duration-500 ease-out group-hover:rotate-[45deg] group-hover:scale-110" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="9" width="46" height="34" rx="3"/>
          <path d="M3 17h46"/>
          <circle cx="10" cy="13" r="1.2" fill="currentColor"/>
        </svg>
      )
    },
    {
      idx: "B.",
      type: "Always-on retainers",
      title: "AI agents",
      subtitle: "that earn their seat.",
      desc: "Custom intelligent agents for customer support, sales pipelines, operations, and deep academic research. We design the role scope, standard operating safety measures, and human-in-the-loop seams.",
      bullets: [
        { label: "Discovery", val: "2 wks" },
        { label: "Eval & ship", val: "4 wks" },
        { label: "Pricing", val: "From $6k / mo" },
      ],
      // Custom SVG representing smiling agent
      svg: (
        <svg className="w-12 h-12 text-vermillion transition-transform duration-500 ease-out group-hover:rotate-[45deg] group-hover:scale-110" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="26" cy="26" r="20"/>
          <circle cx="20" cy="22" r="2.2" fill="currentColor"/>
          <circle cx="32" cy="22" r="2.2" fill="currentColor"/>
          <path d="M18 32c3 3 13 3 16 0"/>
        </svg>
      )
    },
    {
      idx: "C.",
      type: "Custom builds",
      title: "Automation",
      subtitle: "that quietly pays rent.",
      desc: "Wire your workflows so manual, repetitive data movements run themselves. CRM sync, bulk invoicing, newsletter indexing, and ops pipelines. We construct the logic gates and write docs you'll actually read.",
      bullets: [
        { label: "System Audit", val: "1 wk" },
        { label: "Build Cycle", val: "3–8 wks" },
        { label: "Pricing", val: "From $12k" },
      ],
      // Custom SVG representing workflow logic loop
      svg: (
        <svg className="w-12 h-12 text-vermillion transition-transform duration-500 ease-out group-hover:rotate-[45deg] group-hover:scale-110" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 12h22a8 8 0 0 1 0 16H22a8 8 0 0 0 0 16h22"/>
          <circle cx="8" cy="12" r="2.5" fill="currentColor"/>
          <circle cx="44" cy="44" r="2.5" fill="currentColor"/>
        </svg>
      )
    }
  ]

  return (
    <div id="services">
      {/* Section Header */}
      <div className="px-4 md:px-7 pt-12 pb-4.5 border-b-[1.5px] border-ink grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-end bg-paper select-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermillion font-medium">
          § 01 — Services
        </span>
        <h2 className="font-sans font-black text-4xl sm:text-[54px] lg:text-[76px] tracking-[-0.045em] leading-[0.92] text-ink">
          What we <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">make,</span> in three columns.
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          Hover ↻ to see scope
        </span>
      </div>

      {/* Grid columns */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b-[1.5px] border-ink bg-paper divide-y-[1.5px] md:divide-y-0 md:divide-x-[1.5px] divide-ink">
        {servicesList.map((svc, idx) => (
          <article
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="group px-6 py-8 flex flex-col justify-between min-h-[360px] relative transition-colors duration-200 cursor-pointer hover:bg-paper-2 select-none"
          >
            <div>
              {/* Card Meta */}
              <div className="flex justify-between items-start font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft mb-4">
                <span>{svc.idx}</span>
                <span>{svc.type}</span>
              </div>

              {/* Title & Sub */}
              <h3 className="font-sans font-extrabold text-[44px] md:text-[48px] leading-[0.9] tracking-[-0.04em] text-ink">
                {svc.title}
                <small className="block serif font-normal italic text-[24px] text-vermillion tracking-[-0.02em] mt-1.5 leading-none">
                  {svc.subtitle}
                </small>
              </h3>

              {/* Description */}
              <p className="text-[14px] leading-[1.5] text-ink-soft mt-5 max-w-[34ch]">
                {svc.desc}
              </p>
            </div>

            {/* Scope Bullet Points & Icon */}
            <div className="mt-8 flex flex-col gap-5">
              <ul className="list-none p-0 m-0 font-mono text-[11px] uppercase tracking-[0.08em] flex flex-col gap-2">
                {svc.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex justify-between border-t border-dashed border-rule-2 pt-2 text-ink-soft">
                    <span>{b.label}</span>
                    <b className="text-ink font-semibold">{b.val}</b>
                  </li>
                ))}
              </ul>
              
              {/* Interactive Vector Icon */}
              <div className="self-end mt-2">
                {svc.svg}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
