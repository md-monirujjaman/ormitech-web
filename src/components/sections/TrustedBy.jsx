import { BookOpen, Camera, Car, Coffee, Droplet, Footprints, Gem, Gift, Heart, House, PawPrint, ShoppingBag, Shirt, Smartphone, Sparkles, Star, Utensils, Zap } from "lucide-react";
import { trustedLogos } from "@/data/trustedLogos";
import { interTight } from "@/styles/fonts";

const icons = { ShoppingBag, Zap, Droplet, Star, Coffee, Footprints, Smartphone, Sparkles, Heart, Camera, BookOpen, Car, House, Utensils, Gem, PawPrint, Shirt, Gift };

// A badge in the brand's colour with its symbol, and the name beside it, like a real logo strip.
function Logo({ logo }) {
  const Icon = icons[logo.icon];
  return (
    <span className="flex shrink-0 items-center gap-2.5 [-webkit-user-drag:none]" draggable="false">
      <span className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-[0_10px_22px_-12px_rgba(15,23,42,.6)]" style={{ backgroundImage: `linear-gradient(135deg, ${logo.from}, ${logo.to})` }}>
        <Icon aria-hidden strokeWidth={2.2} className="h-5 w-5" />
      </span>
      <span className="text-[19px] font-extrabold tracking-[-.03em] text-[#0B0D12]">{logo.name}</span>
    </span>
  );
}

function Row({ logos, reverse, duration }) {
  // The list is repeated so one copy is wider than any screen, and drawn twice so the loop has no gap; repeats are hidden from assistive tech.
  return (
    <div className="flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map(copy => (
        <ul key={copy} aria-hidden="true" className={`flex shrink-0 items-center gap-14 pr-14 motion-safe:animate-marquee motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`} style={{ animationDuration: duration }}>
          {[...logos, ...logos].map((logo, i) => <li key={`${copy}-${i}`}><Logo logo={logo} /></li>)}
        </ul>
      ))}
    </div>
  );
}

// Two rows of customer logos drifting right to left. Not selectable, not draggable. Each logo is in one row only.
export default function TrustedBy() {
  const half = Math.ceil(trustedLogos.length / 2);
  return (
    <section aria-labelledby="trusted-title" className={`${interTight.className} select-none border-y border-slate-200 bg-white py-14 text-[#0B0D12]`}>
      <h2 id="trusted-title" className="px-6 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-slate-500">Trusted by businesses across Bangladesh</h2>
      <div className="mt-8 flex flex-col gap-5">
        <Row logos={trustedLogos.slice(0, half)} duration="42s" />
        <Row logos={trustedLogos.slice(half)} reverse duration="50s" />
      </div>
    </section>
  );
}
