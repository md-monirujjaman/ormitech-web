// The big ORMITECH wordmark at the foot of the home page. The picture is the brand wordmark (with the superscript IT) used as a mask:
// the letters are a faint outline of light, and a red glow sweeps across them. Decorative, the real name is in the logo and copyright line.
export default function HomeWordmark() {
  const mask = { WebkitMaskImage: "url(/images/ormitech-wordmark.png)", maskImage: "url(/images/ormitech-wordmark.png)", WebkitMaskSize: "100% 100%", maskSize: "100% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" };
  return (
    <div aria-hidden="true" className="relative select-none overflow-hidden pb-6 pt-4 sm:pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[70%] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(242,13,69,.22),transparent)] blur-2xl motion-safe:animate-beam" />
      <div className="relative mx-auto aspect-[1897/272] w-full max-w-[1180px]">
        {/* base: letters in a faint white */}
        <div className="absolute inset-0 bg-white/[.62]" style={mask} />
        {/* soft light edge on the letters */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0)_55%)]" style={mask} />
        {/* the red glow that travels along the word */}
        <div className="absolute inset-0 motion-safe:animate-[wm-sweep_5.5s_ease-in-out_infinite]" style={{ ...mask, backgroundImage: "radial-gradient(closest-side, rgba(255,90,130,.95), rgba(242,13,69,.55) 45%, transparent 75%)", backgroundSize: "34% 260%", backgroundRepeat: "no-repeat", backgroundPosition: "-20% 50%" }} />
      </div>
    </div>
  );
}
