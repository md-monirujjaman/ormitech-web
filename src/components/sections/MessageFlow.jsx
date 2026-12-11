"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Bot, MessageSquareText, ShoppingBag, UserRoundCheck } from "lucide-react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { markPath, markViewBox } from "@/data/ormitechMark";
import { ease } from "@/components/ui/Reveal";
import { interTight } from "@/styles/fonts";

// What lands in the inbox: the kind of message, never a made-up customer.
const incoming = [
  { channel: "WhatsApp", text: "Is this still in stock?" },
  { channel: "Facebook", text: "What is the price?" },
  { channel: "Instagram", text: "Do you deliver to my area?" },
  { channel: "Website", text: "I want to place an order" },
  { channel: "WhatsApp", text: "Can I talk to someone?" },
  { channel: "Facebook", text: "Send me the details" },
  { channel: "Instagram", text: "Which sizes do you have?" },
  { channel: "Website", text: "How do I pay?" }
];

const outcomes = [
  { Icon: Bot, title: "Answered by AI", note: "From your catalogue and rules" },
  { Icon: MessageSquareText, title: "Lead captured", note: "Intent saved with the chat" },
  { Icon: ShoppingBag, title: "Order created", note: "Ready for your team" },
  { Icon: UserRoundCheck, title: "Handed to a person", note: "Full history attached" }
];

const BEAT_MS = 2600;
const STACK = 4;

// Confetti thrown off the hub on every beat. Fixed numbers, so server and browser render the same markup.
const confetti = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.18;
  const d = 58 + ((i * 31) % 48);
  return {
    x: `${Math.round(Math.cos(a) * d)}px`,
    y: `${Math.round(Math.sin(a) * d)}px`,
    r: `${(i * 47) % 360}deg`,
    round: i % 3 === 0,
    color: ["#F20D45", "#FF6B8E", "#F5A524", "#C1093A"][i % 4]
  };
});

function MessageCard({ item }) {
  return (
    <li className="flex w-[216px] shrink-0 items-center gap-3 rounded-2xl border border-white bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(13,27,61,.05),0_18px_36px_-22px_rgba(13,27,61,.35)] ring-1 ring-slate-100">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 ring-1 ring-slate-100">
        <ChannelLogo name={item.channel} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">{item.channel}</span>
        <span className="mt-0.5 block truncate text-[13.5px] font-medium text-[#0B0D12]">{item.text}</span>
      </span>
    </li>
  );
}

// Two copies side by side so the loop is seamless: the track slides by exactly half its width.
function IncomingTrack({ run, items = incoming, seconds = 36 }) {
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_70%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent,#000_18%,#000_84%,rgba(0,0,0,.2))]">
      <ul className="flex w-max gap-3 motion-safe:animate-marquee-r" style={{ animationPlayState: run ? "running" : "paused", animationDuration: `${seconds}s` }}>
        {[...items, ...items].map((item, index) => (
          <MessageCard key={index} item={item} />
        ))}
      </ul>
    </div>
  );
}

// The hub: beats once per message, shreds the card that reaches it and throws confetti.
function Hub({ beat, live }) {
  return (
    <div aria-hidden className="relative flex items-center justify-center lg:h-full lg:w-28">
      <span className="absolute left-1/2 top-1/2 hidden h-[135%] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-brand to-transparent shadow-[0_0_20px_3px_rgba(242,13,69,.45)] lg:block motion-safe:animate-beam" />
      <span className="absolute left-1/2 top-1/2 hidden h-[135%] w-14 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(242,13,69,.22),transparent)] blur-md lg:block" />
      <span className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-brand to-transparent lg:hidden" />

      {live && (
        <>
          <span key={`shred-${beat}`} className="pointer-events-none absolute left-0 top-1/2 hidden h-[120px] w-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/40 to-brand lg:block" style={{ transformOrigin: "0 50%", animation: "shred .9s ease-out both" }} />
          {confetti.map((c, i) => (
            <span
              key={`${beat}-${i}`}
              className={`pointer-events-none absolute left-1/2 top-1/2 opacity-0 ${c.round ? "h-[7px] w-[7px] rounded-full" : "h-[9px] w-[6px] rounded-[2px]"}`}
              style={{ background: c.color, "--cx": c.x, "--cy": c.y, "--cr": c.r, animation: "conf 1.15s cubic-bezier(.15,.7,.3,1) both" }}
            />
          ))}
        </>
      )}

      <div className="relative my-3 lg:my-0">
        <span key={`halo-${beat}`} className="absolute -inset-2 rounded-3xl bg-brand/25 blur-md" style={live ? { animation: "beat .6s ease-in-out both" } : undefined} />
        <span key={`hub-${beat}`} className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-[#C1093A] text-white shadow-[0_0_0_6px_rgba(242,13,69,.12),0_22px_50px_-14px_rgba(242,13,69,.7)] ring-1 ring-white/30" style={live ? { animation: "beat .6s ease-in-out both" } : undefined}>
          <svg viewBox={markViewBox} className="h-9 w-9">
            <path d={markPath} fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  );
}

// Results stack up one beat at a time: the newest sits at the bottom, older ones fade upward.
function Outcomes({ beat, still }) {
  const ids = Array.from({ length: STACK }, (_, k) => beat - (STACK - 1) + k).filter(id => id >= 0);
  return (
    <ul className="grid grid-cols-1 gap-2.5 sm:gap-3">
      <AnimatePresence initial={false} mode="popLayout">
        {ids.map((id, k) => {
          const { Icon, title, note } = outcomes[id % outcomes.length];
          const age = ids.length - 1 - k;
          const newest = age === 0;
          return (
            <motion.li
              key={id}
              layout={!still}
              initial={still ? false : { opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: newest ? 1 : Math.max(0.28, 0.72 - (age - 1) * 0.22), y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -26, scale: 0.96 }}
              transition={{ duration: 0.55, ease }}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-3 sm:px-4 ${newest ? "border-brand/40 bg-white shadow-[0_0_0_1px_rgba(242,13,69,.18),0_22px_44px_-20px_rgba(242,13,69,.55)]" : "border-slate-100 bg-white/80 shadow-sm"}`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${newest ? "bg-brand text-white" : "bg-slate-100 text-slate-500"}`}>
                <Icon size={17} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-semibold leading-5 text-[#0B0D12] sm:text-[14.5px]">{title}</span>
                <span className="block text-[11.5px] leading-4 text-slate-500 sm:text-[12.5px]">{note}</span>
              </span>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}

export default function MessageFlow() {
  const ref = useRef(null);
  const run = useInView(ref, { margin: "120px" });
  const still = useReducedMotion();
  const [beat, setBeat] = useState(STACK - 1);

  useEffect(() => {
    if (!run || still) return undefined;
    const timer = setInterval(() => setBeat(value => value + 1), BEAT_MS);
    return () => clearInterval(timer);
  }, [run, still]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="message-flow" aria-labelledby="message-flow-title" className={`${interTight.className} relative overflow-hidden bg-gradient-to-b from-white via-[#FFF7F9] to-white py-16 sm:py-20 lg:py-28`}>
        <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.14),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(242,13,69,.13)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />

        <div className="container-x relative">
          <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-brand shadow-[0_8px_20px_-14px_rgba(242,13,69,.5)]">
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              What changes with OrmiTech
            </span>
            <h2 id="message-flow-title" className="mt-5 text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0D12] [text-wrap:balance] sm:text-[48px] lg:text-[56px]">
              Messages go in.
              <span className="block bg-gradient-to-r from-brand to-[#C1093A] bg-clip-text text-transparent">Sales come out.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-7 text-slate-500 sm:text-base">
              Facebook, Instagram, WhatsApp and website chats reach one workspace. The AI answers from your catalogue, captures the lead and hands over to your team when it matters.
            </p>
          </motion.div>

          <div className="mt-12 grid items-center gap-5 sm:mt-14 lg:mt-16 lg:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,.9fr)] lg:gap-0">
            <div className="min-w-0">
              <p className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[.2em] text-slate-400">What arrives</p>
              <div className="space-y-2.5">
                <IncomingTrack run={run} />
                <IncomingTrack run={run} items={[...incoming].reverse()} seconds={46} />
              </div>
            </div>
            <Hub beat={beat} live={run && !still} />
            <div className="min-w-0 lg:min-h-[372px]">
              <p className="mb-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[.2em] text-slate-400">What you get</p>
              <Outcomes beat={beat} still={still} />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
