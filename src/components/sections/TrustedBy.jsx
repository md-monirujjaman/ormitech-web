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
  cobic: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#A3A3A3" strokeWidth="1.4" />
      <text x="32" y="38" textAnchor="middle" fontSize="17" fontWeight="400" fill="#262626" fontFamily={font}>cbic</text>
    </>
  ),
  dhaka: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <path d="M14 20h36M14 32h36M14 44h36" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" /><path d="M24 14v36M40 14v36" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  pixel: (
    <>
      <rect width="64" height="64" fill="#0F172A" />
      {[[16, 16], [32, 16], [16, 32], [32, 32], [48, 32], [32, 48]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 6} y={y - 6} width="12" height="12" rx="2" fill={x === 32 && y === 32 ? "#38BDF8" : "#fff"} />)}
    </>
  ),
  kitchen: (
    <>
      <rect width="64" height="64" fill="#FFF7ED" />
      <path d="M18 30h28v6a14 14 0 0 1-28 0z" fill="#EA580C" /><path d="M14 30h36" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" /><path d="M46 33h5a4 4 0 0 1 0 8h-6" fill="none" stroke="#EA580C" strokeWidth="2.6" />
      <path d="M26 24c0-3 3-3 3-6M34 24c0-3 3-3 3-6" stroke="#9A3412" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  ),
  nirob: (
    <>
      <defs><linearGradient id="tl-nirob" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="1" stopColor="#312E81" /></linearGradient></defs>
      <rect width="64" height="64" fill="#fff" />
      <path d="M16 48V18l32 30V18" fill="none" stroke="url(#tl-nirob)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  rangon: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <g fillOpacity=".9"><circle cx="25" cy="27" r="13" fill="#EF4444" /><circle cx="39" cy="27" r="13" fill="#3B82F6" /><circle cx="32" cy="39" r="13" fill="#FACC15" /></g>
    </>
  ),
  sheba: (
    <>
      <rect width="64" height="64" fill="#ECFEFF" />
      <path d="M26 16h12v10h10v12H38v10H26V38H16V26h10z" fill="#0891B2" /><circle cx="32" cy="32" r="5" fill="#fff" />
    </>
  ),
  bazaar: (
    <>
      <rect width="64" height="64" fill="#fff" />
      <path d="M12 26h40l-4-10H16z" fill="#DC2626" /><path d="M12 26c0 5 6 5 6.7 0 .7 5 6.6 5 6.6 0 .7 5 6.6 5 6.6 0 .7 5 6.7 5 6.7 0H52" fill="#fff" stroke="#DC2626" strokeWidth="2" />
      <rect x="16" y="30" width="32" height="18" fill="#FEE2E2" /><rect x="28" y="36" width="8" height="12" fill="#DC2626" />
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
  // Each logo appears once: the second row is the other half of the list, not a repeat of the first.
  const first = trustedLogos.slice(0, Math.ceil(trustedLogos.length / 2));
  const second = trustedLogos.slice(Math.ceil(trustedLogos.length / 2));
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
