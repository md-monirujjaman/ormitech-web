"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import ProtectedImage from "@/components/common/ProtectedImage";
import ChannelLogo from "@/components/common/ChannelLogo";
const LaserFlow = dynamic(() => import("@/components/ui/LaserFlow"), { ssr: false });
import { interTight } from "@/styles/fonts";

// Soft side edges so the canvas never shows a hard box where the light stops.
const fadeMask = {
  maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)"
};

const channels = ["Facebook", "Messenger", "Instagram", "WhatsApp", "Gmail", "Website"];

export default function DashboardShowcase() {
  const cardRef = useRef(null);
  const beamBoxRef = useRef(null);
  const [beam, setBeam] = useState(0.82);

  // Keep the beam on the card's right side at every screen size: it is placed at 88% of the card width,
  // measured against the full-width canvas, so on wide screens it no longer drifts past the card.
  useEffect(() => {
    const box = beamBoxRef.current;
    const card = cardRef.current;
    if (!box || !card) return undefined;
    const place = () => {
      const boxRect = box.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      if (!boxRect.width) return;
      setBeam(Math.min(0.95, Math.max(0.05, (cardRect.left - boxRect.left + cardRect.width * 0.88) / boxRect.width)));
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(box);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="dashboard-showcase-title" className={`${interTight.className} relative overflow-hidden bg-[#05060A]`}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-2/3 max-w-5xl -translate-y-1/2 rounded-full bg-brand/[.14] blur-3xl" />

      {/* One beam for the whole section: it starts at the top edge, drops down beside the title and pours over the dashboard card. */}
      <div ref={beamBoxRef} aria-hidden className="pointer-events-none absolute inset-0 z-0" style={fadeMask}>
        <LaserFlow
          surfaceRef={cardRef}
          beamPosition={beam}
          theme="dark"
          color="#F20D45"
          hueSpread={0.12}
          intensity={1.25}
          flare={0.8}
          spread={0.9}
          spill={0.35}
          fog={0.15}
          dust={1.6}
          beamWidth={1.1}
          streaks={1.5}
          dots={1.4}
          pulse={1.3}
          speed={1.3}
          seed={3}
          dpr={1}
          mouseInteraction
          intro
        />
      </div>

      <div className="container-x relative z-10 flex min-w-0 flex-col py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-white/[.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-brand shadow-[0_8px_20px_-14px_rgba(242,13,69,.5)] backdrop-blur">
            <span aria-hidden className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
            OrmiTech IT workspace
          </span>
          <h2 id="dashboard-showcase-title" className="mt-5 text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance] sm:text-[46px] lg:text-[54px]">
            Every customer chat, <span className="bg-gradient-to-r from-brand to-[#C1093A] bg-clip-text text-transparent">one clean dashboard</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-white/60 sm:text-base">
            Contacts, orders and AI replies from every channel — all in one place, so your team always has the full picture.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {channels.map(name => (
              <span key={name} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-[0_12px_26px_-14px_rgba(242,13,69,.55)] ring-1 ring-white/20">
                <ChannelLogo name={name} className="h-5 w-5" />
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[1180px] sm:mt-14 lg:mt-16">
          <div ref={cardRef} className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0B0D12] shadow-[0_40px_120px_-30px_rgba(242,13,69,.55)] ring-1 ring-brand/20 sm:rounded-3xl">
            <ProtectedImage src="/images/dashboard-inbox-v4.webp" alt="The OrmiTech inbox: conversations from every channel, the customer's orders and contact details in one screen" width={2400} height={1149} sizes="(min-width: 1180px) 1180px, 100vw" unoptimized priority />
          </div>
        </div>
      </div>
    </section>
  );
}
