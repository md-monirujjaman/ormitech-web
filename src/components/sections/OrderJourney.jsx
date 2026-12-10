"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, CheckCheck, ChevronLeft, Mic, Phone as PhoneIcon, Play, Star, Video } from "lucide-react";
import { Messenger } from "@thesvg/react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// "The all-new AI that runs every order is here": a pinned red card. A phone rises into view, slides left, and then the chat plays from
// "Assalamualaikum" to the review as the page scrolls, while the checklist on the right follows it. It is an illustration of the product,
// not live data; "Aura Glow" is an invented shop.

const phases = ["Greets and listens", "Shows the products", "Finds the item from a photo", "Takes the order", "Sends the receipt", "Asks for a rating", "Tracks the courier", "Closes with the review"];

// t: c = customer, b = business, time = time divider. p = index into `phases` the message belongs to.
const script = [
  { t: "time", text: "11:42 PM", p: 0 },
  { t: "c", text: "Assalamualaikum", p: 0 },
  { t: "b", text: "Wa alaikum assalam, ma'am 😊\nWelcome to Aura Glow.\nWhat are you looking for today?", p: 0 },
  { t: "c", text: "Serums", p: 1 },
  { t: "b", text: "Of course, ma'am. Here are the serums from our skincare collection 👇", p: 1 },
  { t: "carousel", p: 1 },
  { t: "b", text: "Which one do you like, ma'am?", p: 1 },
  { t: "photo", text: "is this yours? looking for this one", p: 2 },
  { t: "card", product: 1, p: 2 },
  { t: "b", text: "Yes ma'am, this is our Hydrating Hyaluronic Serum ✨\n💰 Price: ৳1,450\n📦 Volume: 30 ml (Daily AM/PM)\nWhich pack size would you like?", replies: ["30 ml", "50 ml", "Combo"], p: 2 },
  { t: "c", text: "is it good for dry skin?", p: 3 },
  { t: "b", text: "Yes ma'am, Hydrating Hyaluronic Serum (30 ml) is specially formulated for dry & dehydrated skin to lock in moisture 💧\n✅ In stock right now.\nShall I book a 30 ml bottle for you?", p: 3 },
  { t: "c", text: "yes 30 ml please. when will i get it?", p: 3 },
  { t: "b", text: "Sure, ma'am. I'm holding a 30 ml bottle for you.\n🚚 It's night now, so we'll hand it over to the courier tomorrow morning. Inside Dhaka it usually arrives within 24 hours.\nTo confirm your order, please send your name, phone number and full address.", p: 3 },
  { t: "voice", p: 3 },
  { t: "card", product: 1, p: 4 },
  { t: "b", text: "✅ Your order #48192 is confirmed, ma'am.\n💰 Total: ৳1,520 (including delivery)\n🚚 It goes to the courier tomorrow morning.\n📦 I'll let you know as soon as it's handed over.", p: 4 },
  { t: "receipt", p: 4 },
  { t: "b", text: "Thank you, ma'am 🙏", p: 4 },
  { t: "rating", p: 5 },
  { t: "b", text: "Thank you so much, ma'am. Your 5 stars mean a lot to us 😊", p: 5 },
  { t: "time", text: "Tomorrow 10:15 AM", p: 6 },
  { t: "b", text: "Your order #48192 has been handed to the courier (Pathao).", button: "Track order", p: 6 },
  { t: "time", text: "Sat 1:40 PM", p: 6 },
  { t: "b", text: "Your parcel (order #48192) will be delivered today. The rider will call you. Please keep ৳1,520 ready.", button: "Track order", p: 6 },
  { t: "time", text: "Sat 4:25 PM", p: 7 },
  { t: "b", text: "Your order #48192 has been delivered, thank you! 🙏 How was our service? We'd be glad if you left a review on our page using the link below.", button: "Leave a review", p: 7 },
  { t: "c", text: "my skin feels so soft 😍 just left a review", p: 7 },
  { t: "b", text: "So happy to hear that, ma'am 🎉\nThank you so much for the review. Hope to see you again soon!", p: 7 }
];

const products = [
  { name: "Vitamin C Brightening Serum", price: "৳1,250", code: "AG-VC10", tone: ["#FFB347", "#F2780C"] },
  { name: "Hydrating Hyaluronic Serum", price: "৳1,450", code: "AG-HA24", tone: ["#7FD4F5", "#2B8FD6"] }
];

// A dropper bottle drawn in SVG, tinted per product.
function Bottle({ tone, className = "h-full" }) {
  const id = `bt-${tone[0].slice(1)}`;
  return (
    <svg viewBox="0 0 60 90" aria-hidden className={className}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={tone[0]} /><stop offset="1" stopColor={tone[1]} /></linearGradient></defs>
      <rect x="24" y="2" width="12" height="16" rx="4" fill="#1F2937" />
      <rect x="27" y="16" width="6" height="12" fill="#CBD5E1" />
      <rect x="12" y="28" width="36" height="58" rx="10" fill={`url(#${id})`} />
      <rect x="17" y="38" width="26" height="30" rx="4" fill="#fff" fillOpacity=".92" />
      <path d="M22 48h16M22 54h12M22 60h8" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 32c0 8-1 40 0 50" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function ProductCard({ product, compact }) {
  return (
    <div className={`${compact ? "w-[132px] shrink-0" : "w-[196px]"} overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm`}>
      <div className={`flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 ${compact ? "h-[74px] p-2" : "h-[92px] p-2.5"}`}><Bottle tone={product.tone} /></div>
      <div className="px-2.5 pb-2.5 pt-2">
        <p className="text-[11px] font-bold leading-snug">{product.name}</p>
        <p className="mt-0.5 text-[10px] text-slate-500">{product.price} · Code: {product.code}</p>
        <div className="mt-2 flex gap-1.5">
          <span className="flex-1 rounded-lg bg-[#0084FF] py-1 text-center text-[9.5px] font-semibold text-white">I want this</span>
          <span className="flex-1 rounded-lg bg-slate-100 py-1 text-center text-[9.5px] font-semibold text-slate-700">Details</span>
        </div>
      </div>
    </div>
  );
}

function Receipt() {
  const rows = [["Customer", "Nafisa Rahman"], ["Order", "#48192"], ["Payment method", "Cash on Delivery"]];
  return (
    <div className="w-[214px] rounded-2xl border border-slate-200 bg-white p-3 text-slate-800 shadow-sm">
      <p className="text-[9px] font-bold uppercase tracking-[.2em] text-slate-400">Receipt</p>
      <dl className="mt-2 space-y-1 text-[10px]">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-2"><dt className="text-slate-500">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
      <div className="mt-2 border-t border-dashed border-slate-200 pt-2 text-[10px]">
        <p className="font-semibold leading-snug">Hydrating Hyaluronic Serum</p>
        <p className="text-slate-500">Code: AG-HA24 · 30 ml · Qty 1</p>
        <div className="mt-1.5 flex justify-between"><span className="text-slate-500">Subtotal</span><span>৳1,450</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span>৳70</span></div>
        <div className="mt-1 flex justify-between border-t border-slate-200 pt-1 text-[11px] font-bold"><span>Total</span><span>৳1,520</span></div>
      </div>
    </div>
  );
}

function Rating() {
  return (
    <div className="w-[214px] rounded-2xl border border-slate-200 bg-white p-3 text-center text-slate-800 shadow-sm">
      <p className="text-[11px] font-bold">How did we do?</p>
      <p className="text-[10px] text-slate-500">Please leave us a rating 🙏</p>
      <div className="mt-2 flex justify-center gap-1">{[0, 1, 2, 3, 4].map(i => <Star key={i} aria-hidden className="h-4 w-4 fill-[#FFB800] text-[#FFB800]" />)}</div>
      <p className="mt-2 rounded-lg bg-slate-100 py-1 text-[10px] font-semibold text-slate-500">You rated ★★★★★</p>
    </div>
  );
}

function Bubble({ item }) {
  const mine = item.t === "c" || item.t === "photo" || item.t === "voice";
  if (item.t === "time") return <p className="py-1 text-center text-[9px] font-medium text-slate-400">{item.text}</p>;
  if (item.t === "carousel") return <div className="-mx-2 flex gap-2 overflow-hidden px-2">{products.map(p => <ProductCard key={p.code} product={p} compact />)}</div>;
  if (item.t === "card") return <ProductCard product={products[item.product]} />;
  if (item.t === "receipt") return <Receipt />;
  if (item.t === "rating") return <Rating />;
  if (item.t === "photo") {
    return (
      <div className="ml-auto max-w-[78%]">
        <div className="flex h-[88px] items-center justify-center rounded-2xl rounded-br-md bg-gradient-to-b from-sky-100 to-sky-200 p-2"><Bottle tone={products[1].tone} /></div>
        <p className="mt-1 rounded-2xl rounded-br-md bg-gradient-to-b from-[#0A8BFF] to-[#0066E6] px-3 py-1.5 text-[11.5px] leading-snug text-white">{item.text}</p>
      </div>
    );
  }
  if (item.t === "voice") {
    return (
      <div className="ml-auto flex items-center gap-2 rounded-2xl rounded-br-md bg-gradient-to-b from-[#0A8BFF] to-[#0066E6] px-3 py-2 text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25"><Play aria-hidden className="h-3 w-3 fill-white" /></span>
        <span className="flex h-5 items-center gap-[2px]">{[6, 12, 8, 16, 10, 18, 7, 13, 9, 15, 6, 11, 8, 5].map((h, i) => <i key={i} className="w-[2px] rounded-full bg-white/80" style={{ height: h }} />)}</span>
        <span className="text-[10px] font-semibold">0:09</span>
      </div>
    );
  }
  return (
    <div className={mine ? "ml-auto max-w-[82%]" : "max-w-[88%]"}>
      <p className={`whitespace-pre-line px-3 py-1.5 text-[11.5px] leading-snug ${mine ? "rounded-2xl rounded-br-md bg-gradient-to-b from-[#0A8BFF] to-[#0066E6] text-white" : "rounded-2xl rounded-bl-md bg-[#F0F0F0] text-slate-800"}`}>{item.text}</p>
      {item.replies && <div className="mt-1.5 flex flex-wrap gap-1.5">{item.replies.map(r => <span key={r} className="rounded-full border border-[#0084FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#0084FF]">{r}</span>)}</div>}
      {item.button && <span className="mt-1.5 block rounded-xl border border-slate-200 bg-white py-1.5 text-center text-[10.5px] font-semibold text-[#0084FF] shadow-sm">{item.button}</span>}
    </div>
  );
}

function Typing() {
  return (
    <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-[#F0F0F0] px-3 py-2.5">
      {[0, 1, 2].map(i => <motion.i key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }} />)}
    </div>
  );
}

function Phone({ visible, typing }) {
  const shown = script.slice(0, visible);
  return (
    <div className="relative aspect-[9/18.6] h-[min(660px,76vh)] rounded-[2.8rem] bg-[#0B0D12] p-[9px] shadow-[0_40px_90px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/20">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[2.2rem] bg-white">
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#0B0D12]" />
        <div className="flex items-center justify-between px-6 pb-1 pt-2.5 text-[10px] font-semibold text-slate-800"><span>11:42</span><span className="opacity-0">.</span></div>
        <div className="flex items-center gap-2 border-b border-slate-100 px-3 pb-2 pt-1">
          <ChevronLeft aria-hidden className="h-4 w-4 text-[#0084FF]" />
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#E8B4A0] to-[#B5651D] text-[10px] font-extrabold text-white">AG</span>
          <span className="min-w-0 flex-1 leading-tight"><b className="block truncate text-[12px] text-[#0B0D12]">Aura Glow</b><span className="flex items-center gap-1 text-[9.5px] text-slate-400"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Active now</span></span>
          <PhoneIcon aria-hidden className="h-3.5 w-3.5 text-[#0084FF]" /><Video aria-hidden className="h-3.5 w-3.5 text-[#0084FF]" />
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden px-2.5 pb-2 pt-2">
          <AnimatePresence initial={false}>
            {shown.slice(-9).map((item, i, arr) => (
              <motion.div key={visible - arr.length + i} initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: "easeOut" }}>
                <Bubble item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
          {typing && <Typing />}
        </div>
        <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2">
          <span className="flex-1 rounded-full bg-[#F0F2F5] px-3 py-1.5 text-[10.5px] text-slate-400">Aa</span>
          <Mic aria-hidden className="h-4 w-4 text-[#0084FF]" />
        </div>
        <div className="mx-auto mb-1.5 h-1 w-24 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}

const glow = "radial-gradient(60% 55% at 82% 0%,rgba(255,120,150,.28),transparent 70%)";
const dark = "linear-gradient(135deg,#4A0A1C 0%,#8E0C2E 38%,#C70A3A 62%,#2A0A15 100%)";
const hexPattern = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.09' stroke-width='1.2'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34zM28 100L0 84V50l28-16 28 16v34z'/%3E%3C/g%3E%3C/svg%3E\")";

export default function OrderJourney() {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [visible, setVisible] = useState(reduced ? script.length : 0);
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Scrolling only drives the card and phone moving into place. Once the phone has settled the chat plays by itself on a timer, and starts
  // over if the visitor scrolls back up above the section.
  useMotionValueEvent(scrollYProgress, "change", p => {
    setStarted(prev => (prev ? p >= 0.3 : p >= 0.52));
  });

  useEffect(() => {
    if (reduced) return undefined;
    if (!started) {
      setVisible(0);
      setTyping(false);
      return undefined;
    }
    let timer;
    const step = i => {
      if (i >= script.length) return;
      const item = script[i];
      const theirs = item.t === "b" || item.t === "carousel" || item.t === "card" || item.t === "receipt" || item.t === "rating";
      const wait = theirs ? 1300 + Math.min(1700, (item.text ? item.text.length : 40) * 20) : item.t === "time" ? 800 : 1600;
      setTyping(theirs);
      timer = setTimeout(() => {
        setTyping(false);
        setVisible(i + 1);
        timer = setTimeout(() => step(i + 1), 900);
      }, wait);
    };
    timer = setTimeout(() => step(0), 600);
    return () => clearTimeout(timer);
  }, [started, reduced]);

  // Plain functions, not range arrays: with arrays framer hands the work to the browser's native view timeline, which measures a pinned
  // (sticky) section wrongly and fades things at the wrong scroll position.
  const ramp = (p, a, b, from, to) => from + (to - from) * Math.min(1, Math.max(0, (p - a) / (b - a)));
  const phoneY = useTransform(scrollYProgress, p => `${ramp(p, 0, 0.3, 58, 0)}vh`);
  const phoneLeft = useTransform(scrollYProgress, p => `${ramp(p, 0.3, 0.5, 50, wide ? 29 : 50)}%`);
  const introOpacity = useTransform(scrollYProgress, p => ramp(p, 0.2, 0.38, 1, 0));
  const sideOpacity = useTransform(scrollYProgress, p => ramp(p, 0.4, 0.55, 0, 1));
  const sideX = useTransform(scrollYProgress, p => ramp(p, 0.4, 0.55, 48, 0));

  const phase = script[Math.max(0, visible - 1)].p;
  const done = visible >= script.length;

  const body = (
    <>
      <motion.div style={reduced ? undefined : { opacity: introOpacity }} className="pointer-events-none absolute inset-x-0 top-[7vh] z-10 px-6 text-center text-white">
        <h2 className="mx-auto max-w-[18ch] text-[clamp(1.9rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-.03em]">The all-new AI that runs every order is here</h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {[["Messenger", "Messenger"], ["Instagram", "Instagram"], ["WhatsApp", "WhatsApp"], ["Website", "Website chat"]].map(([id, label]) => (
            <span key={id} className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
              {id === "Messenger" ? <Messenger aria-hidden variant="default" className="h-3.5 w-3.5" /> : <ChannelLogo name={id} className="h-3.5 w-3.5" />}
              {label}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div style={reduced ? { left: "50%" } : { left: phoneLeft }} className="absolute inset-y-0 z-20 flex w-0 items-center justify-center">
        <motion.div style={reduced ? undefined : { y: phoneY }}><Phone visible={reduced ? script.length : visible} typing={typing} /></motion.div>
      </motion.div>

      {/* Phones are narrow: below lg the checklist collapses to one caption above the phone. */}
      <motion.p style={reduced ? undefined : { opacity: sideOpacity }} className="absolute inset-x-0 top-[3.2vh] z-10 px-6 text-center text-sm font-semibold text-white lg:hidden">{done ? "Done. Ready for the next customer." : phases[phase]}</motion.p>

      <div className="absolute inset-y-0 right-[5%] z-10 hidden w-[min(40%,520px)] items-center lg:flex">
      <motion.div style={reduced ? undefined : { opacity: sideOpacity, x: sideX }} className="text-white">
        <h3 className="text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-[1.05] tracking-[-.03em]">Every order, start to finish. By itself.</h3>
        <p className="mt-4 max-w-[44ch] text-base text-white/85">From the first hello to the five-star review, the AI answers in your tone, shows your products, takes the order and keeps the customer updated.</p>
        <ol className="mt-6 space-y-2">
          {phases.map((label, i) => {
            const state = done || i < phase ? "done" : i === phase ? "active" : "todo";
            return (
              <li key={label} className={`flex items-center gap-3 text-[15px] transition-opacity ${state === "todo" ? "opacity-45" : "opacity-100"}`}>
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition ${state === "done" ? "bg-brand text-white" : state === "active" ? "bg-white/25 ring-2 ring-white" : "bg-white/10"}`}>{state === "done" ? <Check aria-hidden className="h-3.5 w-3.5" /> : i + 1}</span>
                <span className={state === "active" ? "font-semibold" : ""}>{label}</span>
              </li>
            );
          })}
        </ol>
        <a href={authLinks.register} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#8E0C2E] shadow-[0_18px_40px_-14px_rgba(0,0,0,.45)] transition hover:-translate-y-0.5">Start free <CheckCheck aria-hidden className="h-4 w-4" /></a>
      </motion.div>
      </div>
    </>
  );

  if (reduced) {
    return (
      <section aria-label="An order from hello to review" className={`${interTight.className} px-3 py-10 md:px-6`}>
        <div className="relative mx-auto h-[860px] max-w-[1400px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#4A0A1C] to-[#C70A3A]" style={{ backgroundImage: `${hexPattern}, ${glow}, ${dark}` }}>{body}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="An order from hello to review" className={`${interTight.className} relative h-[250vh] [overflow-anchor:none]`}>
      <div className="sticky top-0 h-screen pb-3 pt-20 md:pb-6 md:pt-24">
        <div className="relative mx-3 h-full overflow-hidden rounded-[2rem] shadow-[0_40px_120px_-40px_rgba(242,13,69,.55)] ring-1 ring-white/10 md:mx-6 md:rounded-[2.5rem]" style={{ backgroundImage: `${hexPattern}, ${glow}, ${dark}` }}>{body}</div>
      </div>
    </section>
  );
}
