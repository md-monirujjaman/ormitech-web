"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, useInView } from "framer-motion";
import { ArrowRight, BellRing, Bot, Check, Clock, Languages, MessageCircle, ShoppingBag, Sparkles, UserRoundCheck } from "lucide-react";
import BrandMark from "@/components/common/BrandMark";
import ChannelLogo from "@/components/common/ChannelLogo";
import { ease } from "@/components/ui/Reveal";
import { interTight } from "@/styles/fonts";

/* ---------- small pictures, drawn in CSS so they match the brand ---------- */

const frame = "relative w-full overflow-hidden rounded-[26px] border border-white bg-white p-4 shadow-[0_1px_2px_rgba(13,27,61,.05),0_40px_80px_-40px_rgba(242,13,69,.4)] ring-1 ring-slate-100 sm:p-6";
const skeleton = "block h-2 rounded-full bg-slate-100";

function InboxVisual() {
  const rows = [["Facebook", "Messenger"], ["Instagram", "Direct messages"], ["WhatsApp", "Your own number"], ["Website", "Chat widget"]];
  return (
    <div className={frame}>
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="text-[13px] font-bold text-[#0B0D12]">Unified inbox</span>
        <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[.12em] text-brandInk">All channels</span>
      </div>
      <ul className="mt-3 space-y-2.5">
        {rows.map(([name, hint], i) => (
          <motion.li key={name} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.07 * i, ease }} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#FAFAFB] px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
              <ChannelLogo name={name} className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-semibold text-[#0B0D12]">{name}</span>
              <span className="block text-[12px] text-slate-500">{hint}</span>
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function AiVisual() {
  return (
    <div className={frame}>
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <span className="flex items-center gap-2 text-[13px] font-bold text-[#0B0D12]"><Sparkles size={14} className="text-brand" /> AI reply</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[.12em] text-slate-500">Bangla · English</span>
      </div>
      <div className="mt-4 space-y-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="max-w-[78%] rounded-2xl rounded-bl-md bg-slate-100 px-3.5 py-2.5 text-[13px] text-slate-700">What is the price of this?</motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.35, ease }} className="ml-auto max-w-[84%] rounded-2xl rounded-br-md bg-gradient-to-br from-brand to-[#C1093A] px-3.5 py-2.5 text-[13px] leading-5 text-white shadow-[0_14px_28px_-14px_rgba(242,13,69,.7)]">
          Here is the product with its price. Want me to place the order for you?
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-2 pt-1">
          {["Same catalogue", "Same rules", "Replies 24/7"].map(label => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11.5px] font-medium text-slate-600"><Check size={12} className="text-brand" aria-hidden />{label}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function HandoverVisual() {
  const steps = [["AI is answering", "Routine questions handled"], ["Customer needs a person", "AI steps back"], ["Your team takes over", "Full conversation attached"]];
  return (
    <div className={frame}>
      <div className="border-b border-slate-100 pb-3 text-[13px] font-bold text-[#0B0D12]">Human handover</div>
      <ol className="relative mt-4 space-y-4 pl-9">
        <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-gradient-to-b from-brand to-slate-200" />
        {steps.map(([title, note], i) => (
          <motion.li key={title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, delay: 0.18 * i, ease }} className="relative">
            <span className={`absolute -left-9 top-0 flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold ${i === 2 ? "bg-brand text-white shadow-[0_0_0_5px_rgba(242,13,69,.15)]" : "bg-white text-brandInk ring-2 ring-brand/40"}`}>{i + 1}</span>
            <span className="block text-[14px] font-semibold text-[#0B0D12]">{title}</span>
            <span className="block text-[12.5px] text-slate-500">{note}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function PipelineVisual() {
  const cols = ["New lead", "Qualified", "Order"];
  return (
    <div className={frame}>
      <div className="border-b border-slate-100 pb-3 text-[13px] font-bold text-[#0B0D12]">Leads and orders</div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {cols.map((col, c) => (
          <div key={col} className="min-w-0 rounded-2xl bg-[#FAFAFB] p-2 ring-1 ring-slate-100 sm:p-2.5">
            <div className="truncate text-[10.5px] font-bold uppercase tracking-[.1em] text-slate-500">{col}</div>
            <div className="mt-2 space-y-2">
              {Array.from({ length: 3 - c }).map((_, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 * (c + i), ease }} className="space-y-1.5 rounded-xl bg-white p-2 shadow-sm ring-1 ring-slate-100">
                  <span className={`${skeleton} w-4/5`} />
                  <span className={`${skeleton} w-3/5`} />
                  <span className={`block h-1.5 w-8 rounded-full ${c === 2 ? "bg-brand" : "bg-brand/30"}`} />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ---------- generated pictures; the real brand logos are laid over the blank slots ---------- */

function Shot({ src, alt, children }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[26px] ring-1 ring-white/10 shadow-[0_40px_80px_-40px_rgba(242,13,69,.55)]">
      <Image src={src} alt={alt} width={1448} height={1086} sizes="(min-width: 1024px) 560px, 92vw" draggable={false} className="block h-auto w-full select-none" />
      {children}
    </div>
  );
}

// Slot centres measured on the 1448 x 1086 picture, as percentages.
const slot = (cx, cy, size) => ({ left: `${((cx - size / 2) / 1448) * 100}%`, top: `${((cy - size / 2) / 1086) * 100}%`, width: `${(size / 1448) * 100}%` });

function InboxPicture() {
  const names = ["Facebook", "Instagram", "WhatsApp", "Website"];
  const small = [288, 455, 614, 770];
  const big = [393, 520, 645, 770];
  return (
    <Shot src="/images/why/inbox.webp" alt="Four channels flowing into one shared inbox">
      {names.map((name, i) => (
        <span key={`s-${name}`} style={slot(165, small[i], 52)} className="absolute flex aspect-square items-center justify-center"><ChannelLogo name={name} className="h-full w-full" /></span>
      ))}
      {names.map((name, i) => (
        <span key={`b-${name}`} style={slot(686, big[i], 62)} className="absolute flex aspect-square items-center justify-center"><ChannelLogo name={name} className="h-full w-full" /></span>
      ))}
    </Shot>
  );
}

function AiPicture() {
  return (
    <Shot src="/images/why/ai.webp" alt="The AI answers a Bangla question from the shop's own catalogue and rules">
      <span style={slot(1215, 690, 74)} className="absolute flex aspect-square items-center justify-center overflow-hidden rounded-full"><BrandMark tone="black" className="h-full w-full" /></span>
    </Shot>
  );
}

function HandoverPicture() {
  return <Shot src="/images/why/handover.webp" alt="The AI answers, a customer asks for a person, and your team takes over the same conversation" />;
}

function LeadsPicture() {
  // Each avatar slot in the picture gets the channel the customer came from.
  const slots = [
    ["Facebook", 125, 173, 50],
    ["Instagram", 670, 233, 46],
    ["WhatsApp", 187, 510, 46],
    ["Facebook", 187, 622, 46],
    ["Instagram", 187, 733, 46],
    ["WhatsApp", 621, 510, 46],
    ["Website", 621, 626, 46],
    ["Facebook", 1072, 521, 46]
  ];
  return (
    <Shot src="/images/why/leads.webp" alt="A conversation becomes a lead, moves through qualified and ends as an order">
      {slots.map(([name, cx, cy, size]) => (
        <span key={`${name}-${cx}-${cy}`} style={slot(cx, cy, size)} className="absolute flex aspect-square items-center justify-center"><ChannelLogo name={name} className="h-full w-full" /></span>
      ))}
    </Shot>
  );
}

// Each picture sits on a glowing stage with small floating badges around it.
function Stage({ children, floats = [], bare = false }) {
  if (bare) return <div className="relative w-full">{children}</div>;
  return (
    <div className="relative isolate overflow-hidden rounded-[34px] border border-white bg-gradient-to-br from-[#FFF1F4] via-white to-[#FFE3EA] p-5 shadow-[0_1px_2px_rgba(13,27,61,.05),0_50px_90px_-50px_rgba(242,13,69,.55)] ring-1 ring-brand/10 sm:p-9 lg:min-h-[470px] lg:p-10">
      <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.28),transparent)] blur-xl motion-safe:animate-beam" />
      <div aria-hidden className="absolute -bottom-20 -left-16 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,107,142,.3),transparent)] blur-xl" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(242,13,69,.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      <div className="flex h-full items-center lg:min-h-[390px]">
        <div className="w-full lg:scale-[1.06]">{children}</div>
      </div>
      {floats.map(({ Icon, label, className }, i) => (
        <span key={label} style={{ animationDelay: `${i * 0.9}s` }} className={`absolute hidden items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[12px] font-bold text-[#0B0D12] shadow-[0_18px_34px_-14px_rgba(242,13,69,.5)] ring-1 ring-brand/15 motion-safe:animate-float sm:inline-flex ${className}`}>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white"><Icon size={13} aria-hidden /></span>
          {label}
        </span>
      ))}
    </div>
  );
}

const stageFloats = [
  [{ Icon: BellRing, label: "New message", className: "right-5 top-5" }, { Icon: MessageCircle, label: "4 channels, 1 inbox", className: "bottom-6 left-5" }],
  [{ Icon: Languages, label: "Bangla or English", className: "right-5 top-5" }, { Icon: Clock, label: "Always on", className: "bottom-6 left-5" }],
  [{ Icon: UserRoundCheck, label: "Your team takes over", className: "right-5 top-5" }, { Icon: Bot, label: "AI steps back", className: "bottom-6 left-5" }],
  [{ Icon: ShoppingBag, label: "Order ready", className: "right-5 top-5" }, { Icon: Sparkles, label: "Lead saved", className: "bottom-6 left-5" }]
];

const points = [
  { n: "01", title: "One inbox, every channel", text: "Facebook, Instagram, WhatsApp and website chat land in one shared workspace. No more switching between apps to find a message.", Visual: InboxPicture, bare: true },
  { n: "02", title: "AI that knows your business", text: "It answers from your own catalogue and rules, in Bangla, English or both, and keeps the recent conversation in mind.", Visual: AiPicture, bare: true },
  { n: "03", title: "Humans stay in control", text: "When a customer needs a person, the chat moves to your team with the full history. Nothing is lost on the way.", Visual: HandoverPicture, bare: true },
  { n: "04", title: "Leads and orders captured", text: "Customer intent is saved as a lead and ready orders reach your team, so a good conversation becomes a sale.", Visual: LeadsPicture, bare: true }
];

function Point({ point, index, active, onActive }) {
  const ref = useRef(null);
  // The point nearest the middle of the screen becomes the active one.
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (centred) onActive(index);
  }, [centred, index, onActive]);
  const { Visual } = point;
  const on = active === index;

  return (
    <li ref={ref} className="lg:flex lg:min-h-[58vh] lg:items-center">
      <button
        type="button"
        onClick={() => onActive(index)}
        aria-current={on ? "true" : undefined}
        className="group flex w-full gap-4 text-left sm:gap-6"
      >
        <span className={`w-[64px] shrink-0 font-serif text-[54px] font-light leading-none transition-colors duration-500 sm:w-[110px] sm:text-[96px] ${on ? "text-brand [text-shadow:0_0_28px_rgba(242,13,69,.45)]" : "text-white/15"}`}>{point.n}</span>
        <span className="min-w-0 pt-1">
          <span className={`block text-[22px] font-bold leading-tight tracking-[-0.02em] transition-colors duration-500 sm:text-[26px] ${on ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>{point.title}</span>
          <span className={`mt-2 block max-w-md text-[15px] leading-7 transition-colors duration-500 ${on ? "text-white/70" : "text-white/35"}`}>{point.text}</span>
        </span>
      </button>
      {/* On phones and tablets the picture sits under its own point. */}
      <div className="mt-5 lg:hidden"><Stage bare={point.bare} floats={stageFloats[index]}><Visual /></Stage></div>
    </li>
  );
}

export default function WhyDifferent() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="why-ormitech" aria-labelledby="why-title" className={`${interTight.className} relative overflow-x-clip bg-[#05060A] py-16 sm:py-20 lg:py-28`}>
        <div aria-hidden className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-brand opacity-[.18] blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-brand opacity-[.14] blur-3xl" />

        <div className="container-x relative">
          <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
            <h2 id="why-title" className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white [text-wrap:balance] sm:text-[48px]">
              What makes OrmiTech <span className="font-serif font-medium italic text-brand">different</span> from other tools
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-7 text-white/60 sm:text-base">
              Most chat tools stop at showing you messages. OrmiTech replies, follows up and keeps your team in the loop.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-10 sm:mt-14 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <ol className="space-y-12 lg:space-y-0">
              {points.map((point, index) => (
                <Point key={point.n} point={point} index={index} active={active} onActive={setActive} />
              ))}
            </ol>

            <div className="relative hidden lg:block">
              <div className="sticky top-[calc(50vh-190px)]"><div aria-hidden className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.28),transparent)] blur-2xl motion-safe:animate-beam" />
                {/* All the pictures stay mounted on top of each other, so each is already loaded when its point comes up. */}
                <div className="grid">
                  {points.map(({ n, Visual, bare }, index) => (
                    <div key={n} aria-hidden={index !== active} className={`[grid-area:1/1] transition-[opacity,transform] duration-300 ease-out ${index === active ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
                      <Stage bare={bare} floats={stageFloats[index]}><Visual /></Stage>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center lg:mt-16">
            <Link href="/how-it-works" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-[#B8082F] to-[#1A0A0F] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_16px_32px_-14px_rgba(242,13,69,.6)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-14px_rgba(242,13,69,.75)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30">
              See how it works
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
