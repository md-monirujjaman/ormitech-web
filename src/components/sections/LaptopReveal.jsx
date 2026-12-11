"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Bot, Inbox, Target } from "lucide-react";
import { markPath, markViewBox } from "@/data/ormitechMark";
import { interTight } from "@/styles/fonts";

const chips = [
  { Icon: Inbox, label: "Unified inbox" },
  { Icon: Bot, label: "AI replies" },
  { Icon: Target, label: "Leads and orders" }
];

// Thin light streaks that rush outward from behind the laptop. Fixed angles, so server and browser render the same markup.
const streaks = Array.from({ length: 52 }, (_, i) => ({
  angle: (i * 360) / 52 + ((i * 37) % 7),
  inner: 16 + ((i * 53) % 24),
  length: 14 + ((i * 29) % 28),
  delay: ((i * 17) % 20) / 10,
  duration: 2.2 + ((i * 13) % 14) / 10
}));

function Streaks() {
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="laptop-streak" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#FF6B8E" stopOpacity="0" />
          <stop offset="1" stopColor="#FFB3C4" stopOpacity=".95" />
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

// Both pictures are tinted from green to the brand red with a hue rotation.
const tint = { filter: "hue-rotate(205deg) saturate(1.25) brightness(1.05)" };

// A real 3D laptop. The keyboard deck lies flat, the lid is hinged on the deck's back edge and swings open.
// `lid` is the lid angle in degrees: -86 is shut (lying flat), about -2 is open.
function Laptop({ lid, screen }) {
  return (
    <>
      <motion.div style={{ rotateX: lid, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }} className="relative mx-auto aspect-[1552/978] w-[98.5%]">
        {/* Front of the lid: the screen */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Image src="/images/laptop/screen.png" alt="" aria-hidden width={1552} height={978} sizes="(min-width: 900px) 760px, 80vw" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" style={tint} />
          <motion.div style={{ opacity: screen }} className="absolute inset-[4.6%_1.9%_4.4%_1.9%] overflow-hidden rounded-[3px] bg-[#0B0D12]">
            <Image src="/images/ormitech-dashboard.webp" alt="The OrmiTech inbox: conversations from every channel in one workspace" width={1483} height={1061} sizes="(min-width: 900px) 760px, 80vw" draggable={false} onContextMenu={event => event.preventDefault()} className="h-full w-full select-none object-cover object-top" />
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[.10] via-transparent to-transparent" />
          </motion.div>
        </div>
        {/* Back of the lid, seen while the laptop is shut */}
        <div aria-hidden className="absolute inset-0 grid place-items-center rounded-[3.2%/5%] bg-gradient-to-b from-[#2A0A14] to-[#0B0508] text-brand2/60 shadow-[inset_0_0_0_1px_rgba(255,107,142,.25),inset_0_0_40px_rgba(242,13,69,.15)] [backface-visibility:hidden] [transform:rotateX(180deg)]">
          <svg viewBox={markViewBox} className="w-[7%] min-w-[26px] opacity-70 [filter:drop-shadow(0_0_12px_rgba(242,13,69,.8))]">
            <path d={markPath} fill="currentColor" />
          </svg>
        </div>
      </motion.div>

      {/* Keyboard deck, lying flat in front of the hinge */}
      <div className="absolute left-0 top-full aspect-[1448/1086] w-full" style={{ transformOrigin: "50% 0", transform: "rotateX(90deg)" }}>
        <Image src="/images/laptop/keyboard.webp" alt="" aria-hidden width={1448} height={1086} sizes="(min-width: 900px) 760px, 80vw" draggable={false} className="pointer-events-none h-full w-full select-none rounded-[3%]" style={{ ...tint, boxShadow: "0 0 90px rgba(242,13,69,.5)" }} />
      </div>
    </>
  );
}

const rigClass = "absolute inset-x-0 bottom-[25vh] mx-auto w-[min(620px,44vw)] max-[761px]:bottom-[30vh] max-[761px]:w-[90vw]";

export default function LaptopReveal() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.35 });

  // The laptop opens over the first half of the scroll, then stays open while the section scrolls away.
  const lid = useTransform(p, [0, 0.5], [-86, -2], { clamp: true });
  const lift = useTransform(p, [0, 0.5], ["20vh", "0vh"]);
  const scale = useTransform(p, [0, 0.5], [0.78, 1]);
  const screen = useTransform(p, [0.2, 0.5], [0, 1]);
  const wordOpacity = useTransform(p, [0, 0.2, 1], [0, 1, 1]);
  const wordScale = useTransform(p, [0, 0.5], [0.92, 1]);
  const wordY = useTransform(p, [0, 0.5], [40, 0]);
  const streakOpacity = useTransform(p, [0, 0.25, 0.7, 1], [0, 0.95, 0.95, 0.5]);
  const streakScale = useTransform(p, [0, 1], [0.7, 1.6]);
  const tail = useTransform(p, [0.4, 0.58], [0, 1]);
  const tailY = useTransform(p, [0.4, 0.58], [24, 0]);

  // Visitors who prefer less motion get the finished picture at once, with no scroll-pinned stage.
  if (reduce) {
    return (
      <section id="laptop-reveal" aria-labelledby="laptop-title" className={`${interTight.className} relative overflow-hidden bg-[#0B0D12] py-16 text-white sm:py-24`}>
        <div className="container-x relative text-center">
          <h2 id="laptop-title" className="text-[40px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[64px]">One inbox. <span className="text-brand2">Every customer.</span></h2>
          <div className="relative mx-auto mt-10 w-[min(560px,86vw)] pb-[28%] [perspective:1500px]">
            <div className="relative [transform-style:preserve-3d] [transform:rotateX(-7deg)]"><Laptop lid={-2} screen={1} /></div>
          </div>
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
    <section ref={ref} id="laptop-reveal" aria-labelledby="laptop-title" className={`${interTight.className} relative h-[220vh] bg-[#0B0D12] text-white max-[761px]:h-[190vh]`}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(242,13,69,.42),rgba(120,6,32,.25)_35%,transparent_70%)]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(242,13,69,.22)_50%,transparent_70%)]" />
        <motion.div aria-hidden style={{ opacity: streakOpacity, scale: streakScale }} className="absolute inset-0 [transform-origin:50%_62%]">
          <Streaks />
        </motion.div>

        <motion.h2 id="laptop-title" style={{ opacity: wordOpacity, scale: wordScale, y: wordY }} className="pointer-events-none absolute inset-x-0 top-[calc(76px+3%)] z-[1] px-5 text-center text-[clamp(36px,8.5vw,118px)] font-bold leading-[.95] tracking-[-0.04em]">
          <span className="block bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">One inbox.</span>
          <span className="block bg-gradient-to-b from-brand2 to-brand/40 bg-clip-text text-transparent">Every customer.</span>
        </motion.h2>

        {/* The camera: perspective sits on this layer, so the lid and the deck share one view. */}
        <div className="absolute inset-0 z-[2]" style={{ perspective: 1500, perspectiveOrigin: "50% 58%" }}>
          <motion.div style={{ y: lift, scale, rotateX: -7, transformStyle: "preserve-3d" }} className={rigClass}>
            <Laptop lid={lid} screen={screen} />
          </motion.div>
        </div>

        <motion.div style={{ opacity: tail, y: tailY }} className="absolute inset-x-0 bottom-[5vh] z-[3] flex flex-col items-center gap-3 px-4 sm:bottom-[7vh]">
          <div className="hidden">
            {chips.map(({ Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-4 py-2 text-[13.5px] font-semibold backdrop-blur"><Icon size={14} className="text-brand2" aria-hidden />{label}</span>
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
