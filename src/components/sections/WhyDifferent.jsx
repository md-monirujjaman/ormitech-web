"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useInView } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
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

const points = [
  { n: "01", title: "One inbox, every channel", text: "Facebook, Instagram, WhatsApp and website chat land in one shared workspace. No more switching between apps to find a message.", Visual: InboxVisual },
  { n: "02", title: "AI that knows your business", text: "It answers from your own catalogue and rules, in Bangla, English or both, and keeps the recent conversation in mind.", Visual: AiVisual },
  { n: "03", title: "Humans stay in control", text: "When a customer needs a person, the chat moves to your team with the full history. Nothing is lost on the way.", Visual: HandoverVisual },
  { n: "04", title: "Leads and orders captured", text: "Customer intent is saved as a lead and ready orders reach your team, so a good conversation becomes a sale.", Visual: PipelineVisual }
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
        <span className={`shrink-0 font-serif text-[44px] font-light leading-none transition-colors duration-500 sm:text-[60px] ${on ? "text-brand [text-shadow:0_0_28px_rgba(242,13,69,.45)]" : "text-slate-300"}`}>{point.n}</span>
        <span className="min-w-0 pt-1">
          <span className={`block text-[22px] font-bold leading-tight tracking-[-0.02em] transition-colors duration-500 sm:text-[26px] ${on ? "text-[#0B0D12]" : "text-slate-400 group-hover:text-slate-600"}`}>{point.title}</span>
          <span className={`mt-2 block max-w-md text-[15px] leading-7 transition-colors duration-500 ${on ? "text-slate-600" : "text-slate-400"}`}>{point.text}</span>
        </span>
      </button>
      {/* On phones and tablets the picture sits under its own point. */}
      <div className="mt-5 lg:hidden"><Visual /></div>
    </li>
  );
}

export default function WhyDifferent() {
  const [active, setActive] = useState(0);
  const Active = points[active].Visual;

  return (
    <MotionConfig reducedMotion="user">
      <section id="why-ormitech" aria-labelledby="why-title" className={`${interTight.className} relative overflow-x-clip bg-gradient-to-b from-white via-[#FFF8FA] to-white py-16 sm:py-20 lg:py-28`}>
        <div aria-hidden className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#FFC9D5] opacity-40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#FFD9E1] opacity-60 blur-3xl" />

        <div className="container-x relative">
          <motion.div className="mx-auto max-w-3xl text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}>
            <h2 id="why-title" className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B0D12] [text-wrap:balance] sm:text-[48px]">
              What makes OrmiTech <span className="font-serif font-medium italic text-brand">different</span> from other tools
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-7 text-slate-500 sm:text-base">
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
                <AnimatePresence mode="wait">
                  <motion.div key={active} initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease }}>
                    <Active />
                  </motion.div>
                </AnimatePresence>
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
