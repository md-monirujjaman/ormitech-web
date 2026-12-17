import { trustedLogos } from "@/data/trustedLogos";
import { getSiteLogos } from "@/lib/siteLogos";
import { interTight } from "@/styles/fonts";

// Invented logo marks, one drawing per id, 48x48, no names. They are placeholders for real customer logos.
const marks = {
  ring: <><circle cx="24" cy="24" r="16" fill="none" stroke="#F20D45" strokeWidth="7" /><circle cx="24" cy="24" r="5" fill="#F20D45" /></>,
  bars: <g fill="#0EA5E9"><rect x="7" y="26" width="8" height="15" rx="3" /><rect x="20" y="16" width="8" height="25" rx="3" /><rect x="33" y="6" width="8" height="35" rx="3" /></g>,
  hexa: <><path d="M24 4 41 14v20L24 44 7 34V14z" fill="#7C3AED" /><path d="M24 15 33 31H15z" fill="#fff" /></>,
  venn: <g style={{ mixBlendMode: "multiply" }}><circle cx="18" cy="24" r="13" fill="#14B8A6" /><circle cx="30" cy="24" r="13" fill="#F59E0B" /></g>,
  chev: <g fill="none" stroke="#111827" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="m9 15 15 11 15-11" /><path d="m9 29 15 11 15-11" opacity=".45" /></g>,
  peaks: <path d="M5 40 15 13l9 17 6-9 13 19z" fill="#2563EB" />,
  wheel: <><path d="M24 24V6a18 18 0 0 1 18 18z" fill="#EC4899" /><path d="M24 24h18a18 18 0 0 1-18 18z" fill="#F472B6" /><path d="M24 24v18A18 18 0 0 1 6 24z" fill="#EC4899" /><path d="M24 24H6A18 18 0 0 1 24 6z" fill="#BE185D" /></>,
  gem: <><path d="M24 4 44 24 24 44 4 24z" fill="#16A34A" /><path d="M24 14 34 24 24 34 14 24z" fill="#fff" /></>,
  arch: <g fill="none" strokeWidth="6" strokeLinecap="round"><path d="M8 40V26a16 16 0 0 1 32 0v14" stroke="#F97316" /><path d="M18 40V27a6 6 0 0 1 12 0v13" stroke="#FDBA74" /></g>,
  shield: <><path d="M24 4 40 10v13c0 10-7 17-16 21C15 40 8 33 8 23V10z" fill="#1E3A8A" /><path d="m16 24 6 6 11-12" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  stack: <><rect x="6" y="6" width="26" height="26" rx="7" fill="#DC2626" /><rect x="16" y="16" width="26" height="26" rx="7" fill="#7F1D1D" fillOpacity=".85" /></>,
  swirl: <g fill="none" stroke="#0891B2" strokeWidth="5" strokeLinecap="round"><path d="M40 24a16 16 0 1 1-16-16" /><path d="M31 24a7 7 0 1 1-7-7" /></g>,
  tri: <><path d="M6 8 28 24 6 40z" fill="#9333EA" /><path d="M24 8 44 24 24 40z" fill="#C084FC" fillOpacity=".9" /></>,
  plus: <g fill="#E11D48"><circle cx="24" cy="10" r="7" /><circle cx="24" cy="38" r="7" /><circle cx="10" cy="24" r="7" /><circle cx="38" cy="24" r="7" /></g>,
  scurve: <g fill="none" stroke="#0F766E" strokeWidth="7" strokeLinecap="round"><path d="M36 13C31 7 12 8 12 17c0 12 24 6 24 17 0 9-19 10-24 3" /></g>,
  bolt: <><circle cx="24" cy="24" r="20" fill="#F59E0B" /><path d="M27 8 14 27h9l-2 13 13-19h-9z" fill="#fff" /></>,
  dots: <g fill="#475569">{[9, 24, 39].flatMap(x => [9, 24, 39].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r={x === 24 && y === 24 ? 5.5 : 3.5} fill={x === 24 && y === 24 ? "#0F172A" : "#475569"} />))}</g>,
  wave: <g fill="none" stroke="#0284C7" strokeWidth="5.5" strokeLinecap="round"><path d="M5 16c6-7 12-7 19 0s13 7 19 0" /><path d="M5 30c6-7 12-7 19 0s13 7 19 0" opacity=".55" /></g>,
  cut: <><path d="M6 6h28l8 8v28H6z" fill="#BE123C" /><circle cx="22" cy="26" r="7" fill="#fff" /></>,
  kbars: <g fill="#4F46E5"><rect x="8" y="6" width="9" height="36" rx="3" /><path d="m22 24 14-18h9L31 24l14 18h-9z" /></g>,
  loops: <g fill="none" stroke="#D946EF" strokeWidth="6" strokeLinecap="round"><path d="M24 24c-4-8-8-10-12-10a10 10 0 0 0 0 20c4 0 8-2 12-10s8-10 12-10a10 10 0 0 1 0 20c-4 0-8-2-12-10z" /></g>,
  mount: <><path d="M3 40 17 12l9 16 5-8 14 20z" fill="#166534" /><path d="M17 12 12 22l5-2 4 5z" fill="#fff" fillOpacity=".9" /></>,
  cells: <g fill="#EA580C"><path d="M15 4 24 9v10l-9 5-9-5V9z" /><path d="M33 4l9 5v10l-9 5-9-5V9z" fillOpacity=".7" /><path d="M24 24l9 5v10l-9 5-9-5V29z" fillOpacity=".85" /></g>,
  half: <><circle cx="24" cy="24" r="17" fill="none" stroke="#0D9488" strokeWidth="6" /><path d="M24 7a17 17 0 0 1 0 34z" fill="#0D9488" /></>
};

function Mark({ logo }) {
  if (logo.url) return <img src={logo.url} alt="" loading="lazy" draggable="false" className="h-full w-full select-none object-cover [-webkit-user-drag:none]" />;
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="" className="h-full w-full select-none p-3.5 [-webkit-user-drag:none]" draggable="false">
      <g className="pointer-events-none">{marks[logo.id]}</g>
    </svg>
  );
}

function Row({ logos, reverse, duration }) {
  // The list is repeated so one copy is wider than any screen, and drawn twice so the loop has no gap; repeats are hidden from assistive tech.
  return (
    <div className="flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map(copy => (
        <ul key={copy} aria-hidden="true" className={`flex shrink-0 items-center gap-5 pr-5 motion-safe:animate-marquee motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`} style={{ animationDuration: duration }}>
          {Array.from({ length: Math.max(2, Math.ceil(10 / Math.max(1, logos.length))) }, () => logos).flat().map((logo, i) => <li key={`${copy}-${i}`} className="h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-full bg-white shadow-[0_12px_30px_-16px_rgba(242,13,69,.45)] sm:h-20 sm:w-20"><Mark logo={logo} /></li>)}
        </ul>
      ))}
    </div>
  );
}

// Two rows of round customer logos drifting right to left. Not selectable, not draggable. Each mark is in one row only.
export default async function TrustedBy() {
  const uploaded = await getSiteLogos();
  const list = uploaded.length > 0 ? uploaded : trustedLogos;
  // A few uploaded logos fit one row; many are split over two.
  const half = uploaded.length > 0 && uploaded.length < 6 ? list.length : Math.ceil(list.length / 2);
  return (
    <section aria-labelledby="trusted-title" className={`${interTight.className} select-none border-y border-white/10 bg-[#05060A] py-14 text-white`}>
      <h2 id="trusted-title" className="px-6 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-white/50">Trusted by businesses across Bangladesh</h2>
      <div className="mt-8 flex flex-col gap-5">
        <Row logos={list.slice(0, half)} duration="46s" />
        {half < list.length && <Row logos={list.slice(half)} reverse duration="54s" />}
      </div>
    </section>
  );
}
