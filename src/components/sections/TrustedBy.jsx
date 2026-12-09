import { trustedLogos } from "@/data/trustedLogos";
import { interTight } from "@/styles/fonts";

const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";

// One drawing per id, 64x64, clipped to a circle.
const drawings = {
  nogor: (
    <>
      <defs><linearGradient id="tl-nogor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2B5A93" /><stop offset="1" stopColor="#12294A" /></linearGradient></defs>
      <rect width="64" height="64" fill="#fff" /><circle cx="32" cy="29" r="19" fill="url(#tl-nogor)" />
      <path d="M21 20h4l3 14h14l3-10H27" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="29" cy="39" r="2" fill="#fff" /><circle cx="40" cy="39" r="2" fill="#fff" />
      <text x="32" y="58" textAnchor="middle" fontSize="6.5" fontWeight="800" letterSpacing="1.2" fill="#12294A" fontFamily={font}>NOGOR</text>
    </>
  ),
  mohua: (
    <>
      <defs><radialGradient id="tl-mohua" cx=".3" cy=".25" r="1"><stop offset="0" stopColor="#E0357F" /><stop offset="1" stopColor="#8E1450" /></radialGradient></defs>
      <rect width="64" height="64" fill="#FFF1F6" />
      {[0, 72, 144, 216, 288].map(angle => <ellipse key={angle} cx="32" cy="20" rx="6.5" ry="11" fill="url(#tl-mohua)" fillOpacity=".95" transform={`rotate(${angle} 32 32)`} />)}
      <circle cx="32" cy="32" r="5" fill="#F9C74F" />
    </>
  ),
  safar: (
    <>
      <rect width="64" height="64" fill="#EAF4FB" />
      <g fill="none" stroke="#1F6FA8" strokeWidth="2.4"><circle cx="32" cy="32" r="17" /><ellipse cx="32" cy="32" rx="7" ry="17" /><path d="M15 32h34M18 23h28M18 41h28" /></g>
      <path d="M36 30 52 14l-6 22-6-3-4 8-2-9z" fill="#F59E0B" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </>
  ),
  loop: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <g fill="none" strokeWidth="5" strokeLinecap="round"><circle cx="25" cy="32" r="11" stroke="#0D9488" /><circle cx="39" cy="32" r="11" stroke="#06B6D4" strokeOpacity=".85" /></g>
    </>
  ),
  peak: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <circle cx="43" cy="21" r="6" fill="#FBBF24" />
      <path d="M6 50 24 22l10 16 7-9 17 21z" fill="#16A34A" /><path d="M24 22l-7 11 5-3 3 4 4-5z" fill="#fff" fillOpacity=".85" />
      <text x="32" y="59" textAnchor="middle" fontSize="6.4" fontWeight="800" letterSpacing="1" fill="#166534" fontFamily={font}>GREEN PEAK</text>
    </>
  ),
  zeba: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <text x="32" y="38" textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="2.5" fill="#1F1F23" fontFamily={serif}>ZEBA</text>
      <path d="M14 43h36" stroke="#A8864A" strokeWidth=".9" /><text x="32" y="51" textAnchor="middle" fontSize="4.6" letterSpacing="2.4" fill="#7A6A44" fontFamily={font}>INTERNATIONAL</text>
    </>
  ),
  boi: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <path d="M14 22c6-2 12-1 18 3 6-4 12-5 18-3v24c-6-2-12-1-18 3-6-4-12-5-18-3z" fill="#1E3A8A" /><path d="M32 25v24" stroke="#fff" strokeWidth="1.6" />
      <path d="M19 28c4-.6 8 0 11 2M19 34c4-.6 8 0 11 2M34 30c3-2 7-2.6 11-2M34 36c3-2 7-2.6 11-2" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" fill="none" />
      <text x="32" y="58" textAnchor="middle" fontSize="6" fontWeight="800" letterSpacing="1.2" fill="#1E3A8A" fontFamily={font}>BOI GHOR</text>
    </>
  ),
  shobuj: (
    <>
      <defs><linearGradient id="tl-shobuj" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8F9D2" /><stop offset="1" stopColor="#BFEA94" /></linearGradient></defs>
      <rect width="64" height="64" fill="url(#tl-shobuj)" />
      <path d="M16 48C14 28 28 14 50 14c1 22-11 36-34 34z" fill="#3F8F2A" /><path d="M18 46C27 36 36 28 46 19" stroke="#E8F9D2" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  ),
  tbt: (
    <>
      <defs><linearGradient id="tl-tbt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#38BDF8" /><stop offset="1" stopColor="#6366F1" /></linearGradient></defs>
      <rect width="64" height="64" fill="#fff" />
      <text x="32" y="39" textAnchor="middle" fontSize="19" fontWeight="900" fontStyle="italic" fill="url(#tl-tbt)" fontFamily={font}>TBT</text>
      <path d="M14 45h36" stroke="url(#tl-tbt)" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  priyo: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <path d="M20 28h24l2 20H18z" fill="#7C3AED" /><path d="M26 28c0-8 12-8 12 0" fill="none" stroke="#7C3AED" strokeWidth="2.6" />
      <path d="M32 44c-5-3-7-5-7-8 0-2 1.6-3.4 3.4-3.4 1.4 0 2.8.8 3.6 2 .8-1.2 2.2-2 3.6-2 1.8 0 3.4 1.4 3.4 3.4 0 3-2 5-7 8z" fill="#fff" />
      <text x="32" y="58" textAnchor="middle" fontSize="7" fontWeight="800" fill="#4C1D95" fontFamily={font}>priyo</text>
    </>
  ),
  flex: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <text x="32" y="39" textAnchor="middle" fontSize="17" fontWeight="900" fill="#111" fontFamily={font}>FLEX</text>
      <path d="M13 28 26 18" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" /><path d="M22 47h22" stroke="#EC4899" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  marvel: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <path d="M12 44 22 18l10 16 10-16 10 26h-7l-4-11-9 14-9-14-4 11z" fill="#0F766E" />
      <text x="32" y="56" textAnchor="middle" fontSize="5.6" fontWeight="800" letterSpacing="1.2" fill="#0F766E" fontFamily={font}>BE YOU</text>
    </>
  ),
  glow: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <g stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map(angle => <path key={angle} d="M32 11v5" transform={`rotate(${angle} 32 32)`} />)}</g>
      <circle cx="32" cy="32" r="11" fill="#F59E0B" /><circle cx="32" cy="32" r="5" fill="#fff" />
    </>
  ),
  cobic: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#A3A3A3" strokeWidth="1.4" />
      <text x="32" y="38" textAnchor="middle" fontSize="17" fontWeight="400" fill="#262626" fontFamily={font}>cbic</text>
    </>
  )
};

function Mark({ logo }) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={logo.name} className="h-14 w-14 shrink-0 select-none overflow-hidden rounded-full ring-1 ring-slate-200 shadow-[0_8px_20px_-12px_rgba(15,23,42,.35)] [-webkit-user-drag:none]" draggable="false">
      <g className="pointer-events-none select-none">{drawings[logo.id]}</g>
    </svg>
  );
}

function Row({ logos, reverse, duration }) {
  // The list is repeated so one copy is wider than any screen, and drawn twice so the loop has no gap; repeats are hidden from assistive tech.
  return (
    <div className="flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map(copy => (
        <ul key={copy} aria-hidden="true" className={`flex shrink-0 items-center gap-8 pr-8 motion-safe:animate-marquee motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`} style={{ animationDuration: duration }}>
          {[...logos, ...logos, ...logos].map((logo, i) => <li key={`${copy}-${i}`}><Mark logo={logo} /></li>)}
        </ul>
      ))}
    </div>
  );
}

// Two rows of customer logos drifting right to left. Not selectable, not draggable.
export default function TrustedBy() {
  const first = trustedLogos.slice(0, Math.ceil(trustedLogos.length / 2));
  const second = trustedLogos.slice(Math.ceil(trustedLogos.length / 2)).concat(first.slice(0, 2));
  return (
    <section aria-labelledby="trusted-title" className={`${interTight.className} select-none border-y border-slate-200 bg-white py-14 text-[#0B0D12]`}>
      <h2 id="trusted-title" className="px-6 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-slate-500">Trusted by businesses across Bangladesh</h2>
      <div className="mt-8 flex flex-col gap-5">
        <Row logos={first} duration="38s" />
        <Row logos={second} duration="46s" />
      </div>
    </section>
  );
}
