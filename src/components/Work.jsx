import { useState } from 'react'

export default function Work() {
  const [hoveredIdx, setHoveredIdx] = useState(null)

  const projects = [
    {
      no: "№ 41",
      year: "2026",
      title: "Bennett Motor Werks",
      italicPart: "luxury shop auto repair",
      tags: ["Website Redesign", "Vite", "Tailwind", "Framer Motion"],
      desc: "Complete premium homepage redesign for a European luxury auto repair shop in Dallas, Texas. Features a dark theme, integrated AI estimate assistant, animated canvas graphics, and a conversion-oriented quote form.",
      kpis: [
        { label: "Performance", val: "98/100" },
        { label: "Redesign Cycle", val: "4 weeks" },
        { label: "Core Web Vitals", val: "Passed" }
      ],
      link: "https://bennett-motor-werks.vercel.app",
      featured: true,
      visualType: "bennett",
    },
    {
      no: "№ 40",
      year: "2026",
      title: "Node Graph Editor",
      italicPart: "AliceNumbers workspace",
      tags: ["Research Tool", "Canvas API", "Mathematical", "JSON Engine"],
      desc: "Visual node graph editor built for Australian mathematician Dominic Cooper's Collatz k-formula research. Engineered an infinite grid canvas, directed edges, expandable subgraphs, and complete workspace state saving.",
      kpis: [
        { label: "Render Load", val: "60 FPS" },
        { label: "State Sync", val: "Instant" },
        { label: "Export Types", val: "JSON / CSV" }
      ],
      link: "https://node-graph-ten.vercel.app/",
      featured: false,
      visualType: "nodegraph",
    },
    {
      no: "№ 39",
      year: "2025",
      title: "Aluminum Zemer v2",
      italicPart: "bilingual commerce catalog",
      tags: ["E-Commerce", "Node.js", "Resend API", "Hebrew / Arabic"],
      desc: "Bilingual catalog order system developed for an industrial aluminum manufacturing company. Implements lightning-fast searchable catalogs, a client cart, instant layout translations, and automated email order routing.",
      kpis: [
        { label: "Catalog Speed", val: "0.8s LCP" },
        { label: "Bilingual Scope", val: "HE / AR" },
        { label: "Orders Delivered", val: "100% Auto" }
      ],
      link: "https://alumyj.com",
      featured: false,
      visualType: "aluminum",
    },
    {
      no: "№ 38",
      year: "2025",
      title: "LeadGen Pro",
      italicPart: "Gemini AI pipeline",
      tags: ["LeadGen Tool", "Gemini API", "Python Scraper", "Automation"],
      desc: "AI-powered business lead generator targeting key niches across US cities. Harnesses Google Gemini API to query, scrape, clean and output verified business phone lines, websites, and emails in structured CSVs.",
      kpis: [
        { label: "Cities Scraped", val: "16+ Niches" },
        { label: "Accuracy", val: "95% Verified" },
        { label: "API Cost", val: "-40% Optimized" }
      ],
      link: "#",
      featured: false,
      visualType: "leadgen",
    },
    {
      no: "№ 37",
      year: "2025",
      title: "USPS Tracking Bot",
      italicPart: "e-com operations automator",
      tags: ["Tracking Bot", "Python Scraping", "API Hooks", "Slack Alerts"],
      desc: "Automated logistics assistant for a Spanish e-commerce distributor. Queries tracking statuses, predicts dispatch dates, and pushes bulk shipping updates to operational dashboard streams.",
      kpis: [
        { label: "Delivery Alerts", val: "1,200/day" },
        { label: "Latency", val: "< 5s Check" },
        { label: "Manual Hours Saved", val: "14 hrs/wk" }
      ],
      link: "#",
      featured: false,
      visualType: "usps",
    },
    {
      no: "№ 36",
      year: "2025",
      title: "Certificate Auto-System",
      italicPart: "bulk document generator",
      tags: ["Python PDF", "Bulk Process", "Vercel serverless", "Email API"],
      desc: "Bulk certificate automation system for a Turkish educational agency. Processes spreadsheet databases, prints high-resolution custom PDF designs, and dispatches authenticated links directly via email.",
      kpis: [
        { label: "Processing Speed", val: "20 docs/sec" },
        { label: "Delivery", val: "Resend API" },
        { label: "Customer Rating", val: "5.0 Stars" }
      ],
      link: "#",
      featured: false,
      visualType: "certificate",
    }
  ]

  // Render a custom vector illustration depending on the project
  const renderVisual = (type) => {
    switch (type) {
      case 'bennett':
        return (
          <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="200" rx="4" fill="var(--ink)" opacity="0.05" />
            <path d="M50 150 L100 60 L150 110 L250 50 L350 150 Z" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="250" cy="50" r="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="250" cy="50" r="4" fill="var(--accent)" />
            <line x1="50" y1="150" x2="350" y2="150" stroke="var(--ink)" strokeWidth="1.5" />
            <path d="M220 120 H280" stroke="var(--ink)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="280" cy="120" r="2.5" fill="var(--ink)" />
          </svg>
        )
      case 'nodegraph':
        return (
          <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="200" rx="4" fill="var(--ink)" opacity="0.05" />
            <circle cx="100" cy="100" r="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="220" cy="70" r="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="220" cy="130" r="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="320" cy="100" r="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <path d="M120 100 L200 70 M120 100 L200 130 M240 70 L300 100 M240 130 L300 100" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
            <polygon points="170,77 165,70 180,77" fill="var(--ink)" />
            <polygon points="170,123 165,130 180,123" fill="var(--ink)" />
            <circle cx="220" cy="70" r="4" fill="var(--accent)" />
          </svg>
        )
      case 'aluminum':
        return (
          <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="200" rx="4" fill="var(--ink)" opacity="0.05" />
            <rect x="80" y="60" width="240" height="80" rx="2" stroke="var(--ink)" strokeWidth="1.5" />
            <line x1="80" y1="100" x2="320" y2="100" stroke="var(--ink)" strokeWidth="1.5" />
            <line x1="160" y1="60" x2="160" y2="140" stroke="var(--ink)" strokeWidth="1.5" />
            <line x1="240" y1="60" x2="240" y2="140" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="160" cy="100" r="5" fill="var(--accent)" />
            <circle cx="240" cy="100" r="5" fill="var(--accent)" />
          </svg>
        )
      default:
        return (
          <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="200" rx="4" fill="var(--ink)" opacity="0.05" />
            <path d="M60 60 H340 V140 H60 Z" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="60" y1="100" x2="340" y2="100" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="200" cy="100" r="16" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.5" />
            <circle cx="200" cy="100" r="6" fill="var(--accent)" />
          </svg>
        )
    }
  }

  return (
    <div id="work">
      {/* Section Header */}
      <div className="px-4 md:px-7 pt-12 pb-4.5 border-b-[1.5px] border-ink grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-6 items-end bg-paper select-none">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-vermillion font-medium">
          § 02 — Selected work
        </span>
        <h2 className="font-sans font-black text-4xl sm:text-[54px] lg:text-[76px] tracking-[-0.045em] leading-[0.92] text-ink">
          Cases, <span className="serif italic font-normal tracking-[-0.02em] text-vermillion">filed</span> by name.
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
          Six of forty-one →
        </span>
      </div>

      {/* Case studies list */}
      <section className="bg-paper divide-y-[1.5px] divide-ink border-b-[1.5px] border-ink">
        {projects.map((proj, idx) => {
          const isHovered = hoveredIdx === idx
          return (
            <article
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="grid grid-cols-1 lg:grid-cols-[80px_1.05fr_1.3fr] transition-colors duration-250 hover:bg-paper-2 group cursor-pointer"
            >
              {/* Col 1: Index Number */}
              <div className="px-4 md:px-6 py-6 border-b-[1.5px] lg:border-b-0 border-ink lg:border-r-[1.5px] font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft select-none flex lg:flex-col justify-between items-start">
                <span>{proj.no}</span>
                <span className="font-semibold text-ink">{proj.year}</span>
              </div>

              {/* Col 2: Content metadata */}
              <div className="px-6 py-6 border-b-[1.5px] lg:border-b-0 border-ink lg:border-r-[1.5px] flex flex-col justify-between gap-6">
                <div>
                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4 select-none">
                    {proj.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] border border-ink px-2.5 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Title with animatable spacing */}
                  <h3
                    style={{
                      letterSpacing: isHovered ? '-0.052em' : '-0.04em',
                      transition: 'letter-spacing 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                    }}
                    className="font-sans font-black text-[38px] md:text-[44px] leading-[0.94] text-ink mb-4"
                  >
                    {proj.title} <span className="serif italic font-normal tracking-[-0.02em] text-vermillion block text-[26px] md:text-[30px] leading-tight">{proj.italicPart}</span>
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] leading-[1.5] text-ink-soft max-w-[42ch]">
                    {proj.desc}
                  </p>
                </div>

                {/* KPIs & Links */}
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dashed border-rule-2 select-none">
                    {proj.kpis.map((kpi, kIdx) => (
                      <div key={kIdx} className="font-mono text-[10px] text-ink-soft uppercase tracking-[0.08em] leading-tight">
                        <b className="font-sans font-extrabold text-[22px] md:text-[28px] text-ink tracking-[-0.03em] block mb-1">
                          {kpi.val}
                        </b>
                        {kpi.label}
                      </div>
                    ))}
                  </div>

                  {proj.link && proj.link !== '#' && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-[0.1em] text-vermillion font-bold border-b border-vermillion pb-0.5 transition-opacity hover:opacity-85"
                    >
                      View live workspace →
                    </a>
                  )}
                </div>
              </div>

              {/* Col 3: Framed illustration preview */}
              <div className="p-6 flex items-stretch justify-stretch bg-paper select-none">
                <div className="placeholder-box ph-moss w-full h-full min-h-[180px] lg:min-h-0 flex items-center justify-center" data-label={`Illustration · ${proj.title}`}>
                  {renderVisual(proj.visualType)}
                </div>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
