"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Bot, Inbox, Target } from "lucide-react";
import { interTight } from "@/styles/fonts";

const chips = [
  { Icon: Inbox, label: "Unified inbox" },
  { Icon: Bot, label: "AI replies" },
  { Icon: Target, label: "Leads and orders" }
];

// Thin light streaks that rush outward from behind the laptop. Fixed angles, so server and browser render the same markup.
const streaks = Array.from({ length: 44 }, (_, i) => ({
  angle: (i * 360) / 44 + ((i * 37) % 7),
  inner: 18 + ((i * 53) % 22),
  length: 14 + ((i * 29) % 26),
  delay: ((i * 17) % 20) / 10,
  duration: 2.4 + ((i * 13) % 14) / 10
}));

function Streaks() {
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="laptop-streak" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FF6B8E" stopOpacity="0" />
          <stop offset="1" stopColor="#FFB3C4" stopOpacity=".9" />
        </linearGradient>
      </defs>
      {streaks.map((s, i) => (
        <g key={i} transform={`rotate(${s.angle})`}>
          <line x1={s.inner} x2={s.inner + s.length} y1="0" y2="0" stroke="url(#laptop-streak)" strokeWidth=".6" strokeLinecap="round" style={{ animation: `streak ${s.duration}s linear ${s.delay}s infinite` }} />
        </g>
      ))}
    </svg>
  );
}

// A real 3D laptop: the keyboard deck lies flat, the lid is hinged on its back edge and swings open.
// Both pictures are tinted from green to the brand red with a hue rotation.
const tint = { filter: "hue-rotate(205deg) saturate(1.25) brightness(1.05)" };

function Laptop({ lid, screen, tilt = -20 }) {
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: "min(860px, 92vw, 50vh)", perspective: 1800, perspectiveOrigin: "50% 20%" }}>
      <div className="relative w-full" style={{ transformStyle: "preserve-3d", transform: `rotateX(${tilt}deg)`, transformOrigin: "50% 100%", paddingBottom: "40%" }}>
        {/* Lid */}
        <motion.div style={{ rotateX: lid, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }} className="absolute inset-x-0 top-0 aspect-[1552/978]">
          <div className="absolute inset-0 [backface-visibility:hidden]">
            <Image src="/images/laptop/screen.png" alt="" aria-hidden width={1552} height={978} sizes="(min-width: 900px) 760px, 92vw" priority={false} draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" style={tint} />
            <motion.div style={{ opacity: screen }} className="absolute inset-[4.6%_1.9%_4.4%_1.9%] overflow-hidden rounded-[3px] bg-[#0B0D12]">
              <Image src="/images/ormitech-dashboard.webp" alt="The OrmiTech inbox: conversations from every channel in one workspace" width={1483} height={1061} sizes="(min-width: 900px) 760px, 90vw" draggable={false} onContextMenu={event => event.preventDefault()} className="h-full w-full select-none object-cover object-top" />
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[.10] via-transparent to-transparent" />
            </motion.div>
          </div>
          {/* Back of the lid, seen while it is closed */}
          <div aria-hidden className="absolute inset-0 rounded-[3%] bg-gradient-to-br from-[#2A0A14] via-[#14060B] to-[#05060A] ring-1 ring-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)]" />
        </motion.div>
        {/* Keyboard deck */}
        <div className="absolute inset-x-0 top-full aspect-[1448/1086]" style={{ transformOrigin: "50% 0", transform: "rotateX(90deg)" }}>
          <Image src="/images/laptop/keyboard.webp" alt="" aria-hidden width={1448} height={1086} sizes="(min-width: 900px) 760px, 92vw" draggable={false} className="pointer-events-none h-full w-full select-none rounded-[3%]" style={{ ...tint, boxShadow: "0 0 80px rgba(242,13,69,.45)" }} />
        </div>
      </div>
    </div>
  );
}

export default function LaptopReveal() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  const lid = useTransform(p, [0.04, 0.55], [-90, 8]);
  const screen = useTransform(p, [0.28, 0.55], [0, 1]);
  const lift = useTransform(p, [0, 0.5], [90, 0]);
  const bigOpacity = useTransform(p, [0, 0.18, 0.7, 1], [0, 1, 1, 0.55]);
  const bigScale = useTransform(p, [0, 1], [0.9, 1.08]);
  const bigY = useTransform(p, [0, 1], [24, -6]);
  const streakOpacity = useTransform(p, [0, 0.25, 0.7, 1], [0, 0.9, 0.9, 0.35]);
  const streakScale = useTransform(p, [0, 1], [0.7, 1.5]);
  const tail = useTransform(p, [0.62, 0.8], [0, 1]);
  const tailY = useTransform(p, [0.62, 0.8], [24, 0]);

  // Visitors who prefer less motion get the finished picture at once, with no scroll-pinned stage.
  if (reduce) {
    return (
      <section id="laptop-reveal" aria-labelledby="laptop-title" className={`${interTight.className} relative overflow-hidden bg-[#0B0D12] py-16 text-white sm:py-24`}>
        <div className="container-x relative text-center">
          <h2 id="laptop-title" className="text-[40px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px]">Your whole workspace, <span className="text-brand2">one screen.</span></h2>
          <div className="mt-12"><Laptop lid={8} screen={1} /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {chips.map(({ Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-4 py-2 text-[13.5px] font-semibold"><Icon size={15} className="text-brand2" aria-hidden />{label}</span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="laptop-reveal" aria-labelledby="laptop-title" className={`${interTight.className} relative h-[230vh] bg-[#0B0D12] text-white sm:h-[250vh]`}>
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(242,13,69,.42),rgba(120,6,32,.25)_35%,transparent_70%)]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(242,13,69,.22)_50%,transparent_70%)]" />
        <motion.div aria-hidden style={{ opacity: streakOpacity, scale: streakScale }} className="absolute inset-0 [transform-origin:50%_62%]">
          <Streaks />
        </motion.div>

        <motion.h2 id="laptop-title" style={{ opacity: bigOpacity, scale: bigScale, y: bigY }} className="pointer-events-none absolute inset-x-0 top-[calc(76px+3%)] z-0 px-5 text-center text-[clamp(32px,7.5vw,100px)] font-bold leading-[.95] tracking-[-0.04em] text-white/90 ">
          <span className="block bg-gradient-to-b from-white to-white/35 bg-clip-text text-transparent">One inbox.</span>
          <span className="block bg-gradient-to-b from-brand2 to-brand/40 bg-clip-text text-transparent">Every customer.</span>
        </motion.h2>

        <motion.div style={{ y: lift }} className="relative z-10 mt-[10vh] w-full px-4 sm:mt-[15vh]">
          <Laptop lid={lid} screen={screen} />
        </motion.div>

        <motion.div style={{ opacity: tail, y: tailY }} className="absolute inset-x-0 bottom-4 z-10 flex w-full flex-col items-center gap-3 px-4 sm:bottom-6">
          <div className="hidden flex-wrap justify-center gap-2 sm:flex sm:gap-2.5">
            {chips.map(({ Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3.5 py-1.5 text-[12.5px] font-semibold backdrop-blur sm:px-4 sm:py-2 sm:text-[13.5px]"><Icon size={14} className="text-brand2" aria-hidden />{label}</span>
            ))}
          </div>
          <Link href="/how-it-works" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0B0D12] shadow-[0_16px_40px_-12px_rgba(242,13,69,.7)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/40">
            See how it works
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
