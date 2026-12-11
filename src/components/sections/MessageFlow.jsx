"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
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

function MessageCard({ item }) {
  return (
    <li className="flex w-[216px] shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] px-3.5 py-3 backdrop-blur-sm">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
        <ChannelLogo name={item.channel} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-[.14em] text-white/40">{item.channel}</span>
        <span className="mt-0.5 block truncate text-[13.5px] font-medium text-white/85">{item.text}</span>
      </span>
    </li>
  );
}

// Two copies side by side so the loop is seamless: the track slides by exactly half its width.
function IncomingTrack({ run, items = incoming, seconds = 36 }) {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_70%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,rgba(0,0,0,.25))]">
      <ul
        className="flex w-max gap-3 py-2 motion-safe:animate-marquee-r"
        style={{ animationPlayState: run ? "running" : "paused", animationDuration: `${seconds}s` }}
      >
        {[...items, ...items].map((item, index) => (
          <MessageCard key={index} item={item} />
        ))}
      </ul>
    </div>
  );
}

// Little sparks thrown off where the messages meet the beam. Fixed values so server and browser agree.
const sparks = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
  const d = 46 + ((i * 29) % 34);
  return { sx: `${Math.round(Math.cos(a) * d)}px`, sy: `${Math.round(Math.sin(a) * d)}px`, delay: ((i * 7) % 16) / 10, dur: 1.8 + ((i * 5) % 9) / 10 };
});

function Beam({ run, still }) {
  return (
    <div aria-hidden className="relative flex items-center justify-center lg:h-full lg:w-28">
      {/* vertical beam on desktop, short horizontal glow on phones */}
      <span className="absolute left-1/2 top-1/2 hidden h-[130%] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-brand2 to-transparent shadow-[0_0_18px_3px_rgba(242,13,69,.6)] lg:block motion-safe:animate-beam" />
      <span className="absolute left-1/2 top-1/2 hidden h-[130%] w-10 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(242,13,69,.38),transparent)] blur-md lg:block" />
      <span className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-brand to-transparent lg:hidden" />
      {!still && run && sparks.map((sp, i) => (
        <span key={i} className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#FF9BB3] shadow-[0_0_8px_2px_rgba(255,43,99,.8)]" style={{ "--sx": sp.sx, "--sy": sp.sy, animation: `spark ${sp.dur}s ease-out ${sp.delay}s infinite` }} />
      ))}
      <div className="relative my-3 lg:my-0">
        {!still && run && <span className="absolute inset-0 rounded-2xl bg-brand/40 motion-safe:animate-ping [animation-duration:2.6s]" />}
        <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-[#C1093A] text-white shadow-[0_0_0_6px_rgba(242,13,69,.14),0_22px_50px_-12px_rgba(242,13,69,.8)] ring-1 ring-white/20">
          <svg viewBox={markViewBox} className="h-9 w-9">
            <path d={markPath} fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  );
}

function Outcomes({ run }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!run) return undefined;
    const timer = setInterval(() => setActive(value => (value + 1) % outcomes.length), 1800);
    return () => clearInterval(timer);
  }, [run]);

  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-1">
      {outcomes.map(({ Icon, title, note }, index) => {
        const on = index === active;
        return (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08 * index, ease }}
            className={`flex items-center gap-3 rounded-2xl border px-3 py-3 transition-[background-color,border-color,box-shadow,opacity] duration-500 sm:px-4 ${on ? "border-brand/50 bg-brand/[.14] opacity-100 shadow-[0_0_0_1px_rgba(242,13,69,.25),0_18px_40px_-18px_rgba(242,13,69,.7)]" : "border-white/10 bg-white/[.04] opacity-70"}`}
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${on ? "bg-brand text-white" : "bg-white/10 text-white/60"}`}>
              <Icon size={17} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-semibold leading-5 text-white sm:text-[14.5px]">{title}</span>
              <span className="block text-[11.5px] leading-4 text-white/50 sm:text-[12.5px]">{note}</span>
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

export default function MessageFlow() {
  const ref = useRef(null);
  const run = useInView(ref, { margin: "120px" });
  const still = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="message-flow" aria-labelledby="message-flow-title" className={`${interTight.className} relative overflow-hidden bg-[#0B0D12] py-16 text-white sm:py-20 lg:py-28`}>
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.28),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,#000_15%,transparent_70%)]" />

        <div className="container-x relative">
          <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-white backdrop-blur">
              <span aria-hidden className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              What changes with OrmiTech
            </span>
            <h2 id="message-flow-title" className="mt-5 text-[34px] font-bold leading-[1.06] tracking-[-0.03em] [text-wrap:balance] sm:text-[48px] lg:text-[56px]">
              Messages go in.
              <span className="block bg-gradient-to-r from-brand2 via-[#FF6B8E] to-brand bg-clip-text text-transparent">Sales come out.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-7 text-white/60 sm:text-base">
              Facebook, Instagram, WhatsApp and website chats reach one workspace. The AI answers from your catalogue, captures the lead and hands over to your team when it matters.
            </p>
          </motion.div>

          <div className="mt-12 grid items-center gap-5 sm:mt-14 lg:mt-16 lg:grid-cols-[minmax(0,1.25fr)_auto_minmax(0,.9fr)] lg:gap-0">
            <div className="min-w-0">
              <p className="mb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[.2em] text-white/35">What arrives</p>
              <div className="space-y-2.5">
                <IncomingTrack run={run} />
                <IncomingTrack run={run} items={[...incoming].reverse()} seconds={46} />
              </div>
            </div>
            <Beam run={run} still={still} />
            <div className="min-w-0">
              <p className="mb-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[.2em] text-white/35">What you get</p>
              <Outcomes run={run} />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
