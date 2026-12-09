import { trustedLogos } from "@/data/trustedLogos";
import { interTight } from "@/styles/fonts";

function Mark({ logo }) {
  const { initials, bg, fg, shape } = logo;
  const small = initials.length > 2;
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={logo.name} className="h-14 w-14 shrink-0 select-none rounded-full ring-1 ring-white/10 [-webkit-user-drag:none]" draggable="false">
      <circle cx="32" cy="32" r="32" fill={bg} />
      {shape === "ring" && <circle cx="32" cy="32" r="25" fill="none" stroke={fg} strokeOpacity=".35" strokeWidth="2" />}
      {shape === "globe" && <g fill="none" stroke={fg} strokeOpacity=".4" strokeWidth="1.6"><circle cx="32" cy="32" r="24" /><ellipse cx="32" cy="32" rx="10" ry="24" /><path d="M8 32h48" /></g>}
      {shape === "peak" && <path d="M10 46 26 20l8 12 6-8 14 22z" fill={fg} fillOpacity=".18" />}
      {shape === "book" && <path d="M14 44V22l18 4 18-4v22l-18-4z" fill="none" stroke={fg} strokeOpacity=".35" strokeWidth="2" />}
      {shape === "leaf" && <path d="M14 46C14 26 28 14 50 14c0 22-12 36-36 32z" fill={fg} fillOpacity=".18" />}
      <text x="32" y={small ? 37 : 40} textAnchor="middle" fontSize={small ? 15 : 22} fontWeight="800" fill={fg} fontFamily="system-ui, sans-serif" className="pointer-events-none select-none">{initials}</text>
    </svg>
  );
}

function Row({ logos, reverse, duration }) {
  // The list is repeated so one copy is wider than any screen, and drawn twice so the loop has no gap; repeats are hidden from assistive tech.
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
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
    <section aria-labelledby="trusted-title" className={`${interTight.className} select-none bg-[#141414] py-14 text-white`}>
      <h2 id="trusted-title" className="px-6 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-white/60">Trusted by businesses across Bangladesh</h2>
      <div className="mt-8 flex flex-col gap-5">
        <Row logos={first} duration="38s" />
        <Row logos={second} duration="46s" />
      </div>
    </section>
  );
}
