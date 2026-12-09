"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Camera, Check, CheckCheck, ChevronLeft, Moon, PackageCheck, Phone as PhoneIcon, Send, Star, Truck, Video, X } from "lucide-react";
import { Messenger } from "@thesvg/react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { markPath, markViewBox } from "@/data/ormitechMark";
import { interTight } from "@/styles/fonts";

// "Finally, every conversation runs itself": five jobs the AI does, played as a customer journey. The stage list on the left drives what the
// phone and the workspace on the right show. It is an illustration of the product, not live data.

// Each channel gets its own phone skin, so the chat looks like the app the customer really uses.
const channels = [
  { id: "Messenger", label: "Messenger", short: "Messenger" },
  { id: "Instagram", label: "Instagram", short: "Instagram DM" },
  { id: "WhatsApp", label: "WhatsApp", short: "WhatsApp" },
  { id: "Website", label: "Website", short: "Website chat" }
];

function ChannelIcon({ id, className = "h-4 w-4" }) {
  if (id === "Messenger") return <Messenger aria-hidden variant="default" className={className} />;
  return <ChannelLogo name={id} className={className} />;
}

const skins = {
  Messenger: { wall: "bg-white", head: "bg-white border-b border-slate-100", title: "text-[#0B0D12]", sub: "text-slate-400", out: "bg-gradient-to-b from-[#0A8BFF] to-[#0066E6] text-white rounded-2xl", outTime: "text-white/70", inn: "bg-[#F0F0F0] text-slate-800 rounded-2xl", input: "border-slate-200 bg-[#F0F2F5] text-slate-400", send: "bg-transparent text-[#0084FF]", tick: false },
  Instagram: { wall: "bg-white", head: "bg-white border-b border-slate-100", title: "text-[#0B0D12]", sub: "text-slate-400", out: "bg-gradient-to-br from-[#7F3FF0] via-[#C13584] to-[#F77737] text-white rounded-3xl", outTime: "text-white/70", inn: "bg-[#EFEFEF] text-slate-800 rounded-3xl", input: "border-slate-300 bg-white text-slate-400", send: "bg-transparent text-[#0095F6]", tick: false },
  WhatsApp: { wall: "bg-[#ECE5DD] [background-image:radial-gradient(rgba(0,0,0,.05)_1px,transparent_1px)] [background-size:14px_14px]", head: "bg-[#075E54]", title: "text-white", sub: "text-white/70", out: "bg-[#D9FDD3] text-slate-800 rounded-lg rounded-tr-none", outTime: "text-slate-500", inn: "bg-white text-slate-800 rounded-lg rounded-tl-none", input: "border-transparent bg-white text-slate-400", send: "bg-[#00A884] text-white", tick: true },
  Website: { wall: "bg-slate-50", head: "bg-gradient-to-r from-[#F20D45] to-[#C1093A]", title: "text-white", sub: "text-white/75", out: "bg-brand text-white rounded-2xl rounded-br-md", outTime: "text-white/70", inn: "bg-white text-slate-800 rounded-2xl rounded-bl-md border border-slate-200", input: "border-slate-200 bg-white text-slate-400", send: "bg-brand text-white", tick: false }
};
const STAGE_MS = 5600;

const stages = [
  {
    title: "Answers day and night",
    text: "Instant human-like replies at 3 a.m. too.",
    icon: Moon,
    chip: 0,
    phone: [["in", "Hi, are you open right now?", "3:02 AM"], ["ai", "Yes, we're here 24/7. What are you looking for?", "3:02 AM"]],
    left: { label: "Reply speed", value: "1.2s", note: "Answered at 3:02 AM, no agent needed" },
    right: { title: "AI Reply · Sent", body: "Yes, we're here 24/7. Tell me what you're looking for and I'll help right away.", foot: "Delivered" },
    telemetry: [["Wait time", "1.2 s"], ["Agent needed", "No"], ["Status", "Answered"]]
  },
  {
    title: "Recognises products from photos",
    text: "Customer sends a photo; AI finds the exact SKU.",
    icon: Camera,
    chip: 1,
    phone: [["photo", "Do you have this one?", "3:05 AM"], ["ai", "Found it! Navy Tailored Blazer, size M is in stock.", "3:05 AM"]],
    left: { label: "SKU match", value: "98.4%", note: "Navy Tailored Blazer", image: true },
    right: { title: "AI Vision Scan · Done", body: "Photo matched to catalogue item and stock checked.", foot: "SKU found" },
    telemetry: [["Match", "98.4%"], ["Stock", "In stock"], ["Status", "Matched"]]
  },
  {
    title: "Takes the order in chat",
    text: "Collects name, address, size & quantity automatically.",
    icon: PackageCheck,
    chip: 2,
    phone: [["in", "I'll take it. Size M.", "3:06 AM"], ["ai", "Done! Your order #OT-4821 is confirmed.", "3:06 AM"]],
    left: { label: "Order created", value: "#OT-4821", note: "Added to Orders automatically" },
    right: { title: "Order Sync · Logged", body: "Name, address, size and quantity saved to the order.", foot: "Order confirmed" },
    telemetry: [["Order ID", "#OT-4821"], ["Item", "Blazer · M"], ["Status", "Confirmed"]]
  },
  {
    title: "Sends courier updates",
    text: "Delivery milestones reach buyers without manual typing.",
    icon: Truck,
    chip: 3,
    phone: [["ai", "Your parcel is out for delivery and arrives today.", "11:40 AM"], ["in", "Great, thank you!", "11:41 AM"]],
    left: { label: "Courier", value: "On the way", note: "Out for delivery today" },
    right: { title: "Courier Update · Sent", body: "Your parcel is out for delivery and arrives today.", foot: "Delivered to customer" },
    telemetry: [["Order ID", "#OT-4821"], ["Courier", "Out for delivery"], ["Update", "Sent"]]
  },
  {
    title: "Asks for a review",
    text: "Follows up post-delivery and logs verified ratings.",
    icon: Star,
    chip: 3,
    phone: [["in", "5/5 ★ Fit & fabric are amazing!", "Delivered"], ["ai", "Thanks for the 5★ rating! Here is 10% off your next order.", "Delivered"]],
    left: { label: "Rating", value: "5.0 ★", note: "Verified buyer" },
    right: { title: "AI Review Bot · Logged", body: "Thank you for the 5-star review! We saved your feedback and sent a 10% loyalty code for next time.", foot: "Review saved" },
    telemetry: [["Rating", "5.0 ★"], ["Order ID", "Verified"], ["Reward", "10% Sent"]]
  }
];

const chips = ["1. Vision Scan", "2. SKU Match", "3. Order Sync", "4. Courier"];
const ease = [0.22, 1, 0.36, 1];

function Bubble({ mine, skin, children, time }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 28 }} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[86%] px-3 py-2 text-[12px] leading-snug shadow-sm ${mine ? skin.out : skin.inn}`}>
        {children}
        <span className={`mt-1 flex items-center gap-1 text-[9.5px] ${mine ? `justify-end ${skin.outTime}` : "text-slate-400"}`}>{time}{mine && skin.tick && <CheckCheck aria-hidden className="h-3 w-3 text-[#53BDEB]" />}</span>
      </div>
    </motion.div>
  );
}

function Typing({ skin }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} className="flex justify-start">
      <div className={`flex gap-1 px-3 py-2.5 ${skin.inn}`}>
        {[0, 1, 2].map(dot => <span key={dot} className="h-1.5 w-1.5 rounded-full bg-slate-400 motion-safe:animate-typing" style={{ animationDelay: `${dot * 0.16}s` }} />)}
      </div>
    </motion.div>
  );
}

function PhoneHeader({ channel, skin }) {
  const light = channel.id === "Messenger" || channel.id === "Instagram";
  return (
    <div className={`flex items-center gap-2 px-2.5 py-2.5 ${skin.head}`}>
      <ChevronLeft aria-hidden className={`h-4 w-4 shrink-0 ${light ? "text-[#0084FF]" : "text-white"}`} />
      {channel.id === "Website" ? (
        <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand">
          <svg viewBox={markViewBox} className="h-[18px] w-[18px]"><path d={markPath} fill="currentColor" /></svg>
        </span>
      ) : (
        <span aria-hidden className="relative">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F20D45] to-[#FF8FA8] text-[10px] font-bold text-white">{channel.id === "Instagram" ? "OT" : "OT"}</span>
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white p-px"><ChannelIcon id={channel.id} className="h-3 w-3" /></span>
        </span>
      )}
      <div className="min-w-0 flex-1 leading-tight">
        <p className={`truncate text-[11.5px] font-bold ${skin.title}`}>{channel.id === "Website" ? "OrmiTech Assistant" : "Your Store"}</p>
        <p className={`truncate text-[9.5px] ${skin.sub}`}>{channel.id === "WhatsApp" ? "online" : channel.id === "Website" ? "● Replies instantly" : channel.id === "Instagram" ? "Active now" : "Typically replies instantly"}</p>
      </div>
      {channel.id === "WhatsApp" && <><Video aria-hidden className="h-3.5 w-3.5 text-white" /><PhoneIcon aria-hidden className="h-3.5 w-3.5 text-white" /></>}
      {channel.id === "Messenger" && <><PhoneIcon aria-hidden className="h-3.5 w-3.5 text-[#0084FF]" /><Video aria-hidden className="h-3.5 w-3.5 text-[#0084FF]" /></>}
      {channel.id === "Website" && <X aria-hidden className="h-3.5 w-3.5 text-white/80" />}
      {channel.id === "Instagram" && <><PhoneIcon aria-hidden className="h-3.5 w-3.5 text-slate-700" /><Video aria-hidden className="h-3.5 w-3.5 text-slate-700" /></>}
    </div>
  );
}

function Phone({ stage, stageKey, channel, still }) {
  const skin = skins[channel.id];
  const [shown, setShown] = useState(still ? stage.phone.length : 0);
  const [typing, setTyping] = useState(false);

  // Plays the stage like a real chat: each message lands in turn, and the AI "types" for a moment before it answers.
  useEffect(() => {
    if (still) { setShown(stage.phone.length); setTyping(false); return undefined; }
    setShown(0);
    setTyping(false);
    const timers = [];
    let t = 350;
    stage.phone.forEach(([side], i) => {
      if (side === "ai") { timers.push(setTimeout(() => setTyping(true), t)); t += 1100; }
      timers.push(setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      t += 800;
    });
    return () => timers.forEach(clearTimeout);
  }, [stageKey, channel.id, still, stage.phone]);

  return (
    <div className="w-[236px] shrink-0 overflow-hidden rounded-[32px] border-[7px] border-[#0B0D12] bg-white shadow-[0_30px_60px_-24px_rgba(15,23,42,.55)]">
      <div aria-hidden className="mx-auto -mb-0 h-3 w-16 rounded-b-xl bg-[#0B0D12]" />
      <PhoneHeader channel={channel} skin={skin} />
      <div className={`flex h-[246px] flex-col justify-end gap-2 overflow-hidden px-2.5 py-3 ${skin.wall}`}>
        {stage.phone.slice(0, shown).map(([side, text, time], index) => (
          <Bubble key={`${stageKey}-${channel.id}-${index}`} mine={side === "in"} skin={skin} time={time}>
            {side === "photo" && (
              <span className="mb-1.5 block overflow-hidden rounded-lg">
                <Image src="/images/product-suit-blue.jpg" alt="" width={160} height={120} className="h-[84px] w-full object-cover" />
              </span>
            )}
            {text}
          </Bubble>
        ))}
        <AnimatePresence>{typing && <Typing key="typing" skin={skin} />}</AnimatePresence>
      </div>
      <div className={`flex items-center gap-2 border-t border-slate-100 p-2 ${channel.id === "WhatsApp" ? "bg-[#F0F2F5]" : "bg-white"}`}>
        <span className={`flex flex-1 items-center rounded-full border px-3 py-1.5 text-[10.5px] ${skin.input}`}>{channel.id === "WhatsApp" ? "Message" : channel.id === "Instagram" ? "Message…" : channel.id === "Website" ? "Type your message…" : "Aa"}</span>
        <span aria-hidden className={`flex h-6 w-6 items-center justify-center rounded-full ${skin.send}`}><Send className="h-3 w-3" /></span>
      </div>
    </div>
  );
}

function Workspace({ stage, index, channel }) {
  const channelName = channel.short;
  return (
    <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D12] shadow-[0_40px_80px_-40px_rgba(15,23,42,.6)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5 text-[11px] text-white/70">
        <span aria-hidden className="h-5 w-5 rounded-md bg-brand" />
        <span className="font-semibold text-white">OrmiTech</span>
        <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[9.5px]">AI Workspace</span>
        <span className="ml-auto hidden text-[10px] sm:inline">avg 8.28s</span>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300">Autopilot ON</span>
      </div>
      <div className="grid grid-cols-[96px_1fr] bg-[#F8F9FB] sm:grid-cols-[132px_1fr]">
        <div className="hidden border-r border-slate-200 bg-white p-2.5 sm:block">
          <p className="flex items-center justify-between text-[10px] font-bold text-[#0B0D12]">Live Inbox <span className="rounded-full bg-brand/10 px-1.5 text-[8.5px] text-brand">3 active</span></p>
          <div className="mt-2 rounded-lg border border-brand/20 bg-brand/5 p-2">
            <p className="text-[10px] font-bold text-[#0B0D12]">Sarah Johnson</p>
            <p className="text-[9px] text-slate-400">{channelName} · Blazer SKU</p>
          </div>
          {["Rahim · New lead", "Mitu · Order query"].map(name => <p key={name} className="mt-2 truncate px-2 text-[9.5px] text-slate-400">{name}</p>)}
        </div>
        <div className="col-span-2 p-3 sm:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11.5px] font-bold text-[#0B0D12]">Sarah Johnson <span className="ml-1 font-normal text-slate-400">{channelName} · Verified Buyer</span></p>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-700">5.0 ★ Rated</span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {chips.map((chip, i) => (
              <span key={chip} className={`rounded-md border px-1.5 py-1 text-center text-[9.5px] font-semibold transition-colors duration-300 ${i === stage.chip ? "border-brand/40 bg-brand/10 text-brand" : "border-slate-200 bg-white text-slate-400"}`}>{chip}</span>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-2.5">
                <p className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400">{stage.left.label}<span className="text-brand">{stage.left.value}</span></p>
                {stage.left.image ? (
                  <Image src="/images/product-suit-blue.jpg" alt="" width={160} height={120} className="mt-2 h-[78px] w-full rounded-lg object-cover" />
                ) : (
                  <p className="mt-2 text-[22px] font-bold leading-none text-[#0B0D12]">{stage.left.value}</p>
                )}
                <p className="mt-2 text-[10px] text-slate-500">{stage.left.note}</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-[#F20D45] to-[#C1093A] p-2.5 text-white">
                <p className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-white/80">{stage.right.title}<Check aria-hidden className="h-3 w-3" /></p>
                <p className="mt-2 text-[11px] leading-snug">{stage.right.body}</p>
                <p className="mt-2 text-[9.5px] font-semibold text-white/80">✓✓ {stage.right.foot}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-2.5 rounded-xl border border-slate-200 bg-white p-2.5">
            <p className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400">Order &amp; Courier Telemetry<span>#OT-4821</span></p>
            <AnimatePresence mode="wait">
              <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-2 grid grid-cols-3 gap-1.5">
                {stage.telemetry.map(([label, value]) => (
                  <span key={label} className="rounded-md bg-slate-50 px-2 py-1.5 text-[9.5px] text-slate-400">{label}<b className="mt-0.5 block text-[10.5px] text-[#0B0D12]">{value}</b></span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AutopilotShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const still = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [channelId, setChannelId] = useState("Messenger");
  const channel = channels.find(item => item.id === channelId);
  const [paused, setPaused] = useState(false);
  const stage = stages[index];

  useEffect(() => {
    if (!inView || paused || still) return undefined;
    const timer = setTimeout(() => setIndex(value => (value + 1) % stages.length), STAGE_MS);
    return () => clearTimeout(timer);
  }, [index, inView, paused, still]);

  return (
    <MotionConfig reducedMotion="user">
      <section ref={ref} id="autopilot" aria-labelledby="autopilot-title" className={`${interTight.className} relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#FFF3F6_0%,#FFFFFF_60%)] py-16 sm:py-20 lg:py-28`}>
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(0,0,0,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.03)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-brand">
              Live AI workspace
              <span aria-hidden className="relative flex h-1.5 w-1.5"><span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" /><span className="relative h-1.5 w-1.5 rounded-full bg-brand" /></span>
            </span>
            <h2 id="autopilot-title" className="mt-5 text-[34px] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0D12] [text-wrap:balance] sm:text-[46px] lg:text-[54px]">
              Finally, every conversation <span className="text-brand">runs itself.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500 sm:text-base">Watch a real customer inquiry travel from smartphone to your OrmiTech AI workspace — matched, replied, ordered, and tracked automatically.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <div role="tablist" aria-label="Channel" className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                {channels.map(item => (
                  <button key={item.id} role="tab" aria-selected={channelId === item.id} onClick={() => setChannelId(item.id)} className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${channelId === item.id ? "bg-[#0B0D12] text-white" : "text-slate-500 hover:text-[#0B0D12]"}`}>
                    <ChannelIcon id={item.id} className="h-4 w-4" />{item.label}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-semibold text-slate-600 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50">
                <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${paused || still ? "bg-slate-400" : "bg-emerald-500"}`} />
                {paused || still ? "Paused" : "Auto-play"} {String(index + 1).padStart(2, "0")}/{String(stages.length).padStart(2, "0")}
              </button>
            </div>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.5fr)] lg:gap-12">
            <div>
              <h3 className="text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#0B0D12] sm:text-[30px]">You run the business. <span className="block text-brand">AI handles the hassle.</span></h3>
              <p className="mt-3 text-[14px] text-slate-500">Select any stage below to inspect how OrmiTech AI automates the full customer journey.</p>
              <ol className="relative mt-6 flex flex-col gap-3 pl-6">
                <span aria-hidden className="absolute bottom-6 left-[5px] top-6 w-px bg-slate-200" />
                {stages.map((item, i) => {
                  const Icon = item.icon;
                  const active = i === index;
                  return (
                    <li key={item.title} className="relative">
                      <span aria-hidden className={`absolute -left-[22px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 transition-colors ${active ? "border-brand bg-brand" : "border-slate-300 bg-white"}`} />
                      <button type="button" onClick={() => { setIndex(i); setPaused(true); }} aria-current={active ? "step" : undefined} className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${active ? "border-brand/30 bg-[#FFF3F6] shadow-[0_14px_30px_-20px_rgba(242,13,69,.5)]" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${active ? "bg-brand text-white" : "bg-slate-100 text-slate-500"}`}><Icon aria-hidden className="h-[18px] w-[18px]" /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13.5px] font-bold text-[#0B0D12]">{item.title}</span>
                          <span className="block text-[12px] leading-snug text-slate-500">{item.text}</span>
                        </span>
                        <span className="text-[11px] font-bold text-slate-300">{String(i + 1).padStart(2, "0")}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div aria-live="polite" className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              <div className="sm:-mr-6 sm:mt-14 relative z-10 sm:self-end"><Phone stage={stage} stageKey={index} channel={channel} still={still} /></div>
              <Workspace stage={stage} index={index} channel={channel} />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
