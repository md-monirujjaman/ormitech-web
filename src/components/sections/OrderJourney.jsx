"use client";

import { memo, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Check, CheckCheck, ChevronLeft, ImageIcon, Mic, Phone as PhoneIcon, Play, SendHorizontal, Star, Video } from "lucide-react";
import { Messenger } from "@thesvg/react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// "The all-new AI that runs every order is here": a pinned red card. A phone rises into view, slides left, and then the chat plays from
// "Assalamualaikum" to the review as the page scrolls, while the checklist on the right follows it. It is an illustration of the product,
// not live data; "Nokshi" is an invented shop.

const phases = ["Recognises the post you shared", "Shows the products", "Answers every question", "Takes the order", "Sends the receipt", "Asks for a rating", "Tracks the courier", "Closes with the review"];

// t: c = customer, b = business, time = time divider. p = index into `phases` the message belongs to.
const script = [
  { t: "time", text: "11:42 PM", p: 0 },
  { t: "photo", text: "Assalamualaikum, I saw this on your post. Is it available?", p: 0 },
  { t: "b", text: "Wa alaikum assalam, ma'am 😊\nYes, these are from our Bengali Saree collection 👇", p: 0 },
  { t: "carousel", p: 1 },
  { t: "b", text: "Which one do you like, ma'am?", p: 1 },
  { t: "c", text: "the black one with the red work", p: 1 },
  { t: "card", product: 1, p: 2 },
  { t: "b", text: "Great choice ma'am, this is our Kalo Nakshi Saree ✨\n💰 Price: ৳3,200\n🧵 Soft cotton with hand-worked red motifs\nWould you like it with a blouse piece?", replies: ["With blouse", "Without"], p: 2 },
  { t: "c", text: "with blouse. is the cotton soft enough for summer?", p: 3 },
  { t: "b", text: "Yes ma'am, the cotton base is light and breathable, made for Bangladesh summers 🌿\n✅ It is in stock right now.\nShall I book one for you?", p: 3 },
  { t: "c", text: "yes please. when will i get it?", p: 3 },
  { t: "b", text: "Sure, ma'am. I'm holding one Kalo Nakshi Saree with blouse for you.\n🚚 It's night now, so we'll hand it over to the courier tomorrow morning. Inside Dhaka it usually arrives within 24 hours.\nTo confirm your order, please send your name, phone number and full address.", p: 3 },
  { t: "voice", p: 3 },
  { t: "card", product: 1, p: 4 },
  { t: "b", text: "✅ Your order #48192 is confirmed, ma'am.\n💰 Total: ৳3,270 (including delivery)\n🚚 It goes to the courier tomorrow morning.\n📦 I'll let you know as soon as it's handed over.", p: 4 },
  { t: "receipt", p: 4 },
  { t: "b", text: "Thank you, ma'am 🙏", p: 4 },
  { t: "rating", p: 5 },
  { t: "b", text: "Thank you so much, ma'am. Your 5 stars mean a lot to us 😊", p: 5 },
  { t: "time", text: "Tomorrow 10:15 AM", p: 6 },
  { t: "b", text: "Your order #48192 has been handed to the courier (Pathao).", button: "Track order", p: 6 },
  { t: "time", text: "Sat 1:40 PM", p: 6 },
  { t: "b", text: "Your parcel (order #48192) will be delivered today. The rider will call you. Please keep ৳3,270 ready.", button: "Track order", p: 6 },
  { t: "time", text: "Sat 4:25 PM", p: 7 },
  { t: "b", text: "Your order #48192 has been delivered, thank you! 🙏 How was our service? We'd be glad if you left a review on our page using the link below.", button: "Leave a review", p: 7 },
  { t: "c", text: "the saree looks so beautiful 😍 just left a review", p: 7 },
  { t: "b", text: "So happy to hear that, ma'am 🎉\nThank you so much for the review. Hope to see you again soon!", p: 7 }
];

// The three sarees from the shop's own post; the pictures are crops of that post (public/images/chat).
const products = [
  { name: "Lal Jamdani Saree", price: "৳2,450", code: "NK-JM12", image: "/images/chat/saree-red.webp" },
  { name: "Kalo Nakshi Saree", price: "৳3,200", code: "NK-KN07", image: "/images/chat/saree-black.webp" }
];

function ProductCard({ product, compact }) {
  return (
    <div className={`${compact ? "w-[116px] shrink-0" : "w-[150px]"} overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm`}>
      <img src={product.image} alt={product.name} loading="lazy" draggable="false" className={`w-full object-cover ${compact ? "h-[58px]" : "h-[72px]"}`} />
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
        <p className="font-semibold leading-snug">Kalo Nakshi Saree</p>
        <p className="text-slate-500">Code: NK-KN07 · With blouse · Qty 1</p>
        <div className="mt-1.5 flex justify-between"><span className="text-slate-500">Subtotal</span><span>৳3,200</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span>৳70</span></div>
        <div className="mt-1 flex justify-between border-t border-slate-200 pt-1 text-[11px] font-bold"><span>Total</span><span>৳3,270</span></div>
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
      <div className="ml-auto max-w-[84%]">
        <img src="/images/chat/post-banner.webp" alt="A saree post from the shop's page" loading="lazy" draggable="false" className="w-full rounded-2xl rounded-br-md object-cover" />
        <p className="mt-1 rounded-2xl rounded-br-md bg-[#4F73E8] px-3 py-1.5 text-[11.5px] leading-snug text-white">{item.text}</p>
      </div>
    );
  }
  if (item.t === "voice") {
    return (
      <div className="ml-auto flex items-center gap-2 rounded-2xl rounded-br-md bg-[#4F73E8] px-3 py-2 text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/25"><Play aria-hidden className="h-3 w-3 fill-white" /></span>
        <span className="flex h-5 items-center gap-[2px]">{[6, 12, 8, 16, 10, 18, 7, 13, 9, 15, 6, 11, 8, 5].map((h, i) => <i key={i} className="w-[2px] rounded-full bg-white/80" style={{ height: h }} />)}</span>
        <span className="text-[10px] font-semibold">0:09</span>
      </div>
    );
  }
  return (
    <div className={mine ? "ml-auto max-w-[82%]" : "max-w-[88%]"}>
      <p className={`whitespace-pre-line px-3 py-1.5 text-[11.5px] leading-snug ${mine ? "rounded-2xl rounded-br-md bg-[#4F73E8] text-white" : "rounded-2xl rounded-bl-md bg-[#F0F0F0] text-slate-800"}`}>{item.text}</p>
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

// The chat in the phone is coded. To show a recording first, put the file in public/videos and name it here, for example
// { src: "/videos/order-journey.mp4", poster: "/videos/order-journey-poster.jpg" }; the coded chat then carries on after it.
const VIDEO = null;
// The part of the story the video covers: items before this index are already in the chat when the coded part takes over.
// Without a recording the phone opens with the shared post already sent, so it is never blank while it rises.
const CODED_FROM = VIDEO ? script.findIndex(item => item.p >= 2) : 2;
const CODED_WIDTH = 300;

// The coded chat is designed for a 300px wide screen and scaled to whatever width the phone has, so the text matches the video's.
function ScaledChat({ visible, typing }) {
  const box = useRef(null);
  const [size, setSize] = useState({ w: CODED_WIDTH, h: 400 });
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const sync = () => setSize({ w: el.clientWidth || CODED_WIDTH, h: el.clientHeight || 400 });
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const scale = size.w / CODED_WIDTH;
  const shown = script.slice(0, visible);
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-0 top-0 flex flex-col justify-end gap-2 px-3 pb-2 pt-2" style={{ width: CODED_WIDTH, height: size.h / scale, transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <AnimatePresence initial={false}>
          {shown.slice(-7).map((item, i, arr) => (
            <motion.div key={visible - arr.length + i} initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3, ease: "easeOut" }}>
              <Bubble item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && <Typing />}
      </div>
    </div>
  );
}

function ChatScreen({ visible, typing }) {
  return (
    <div className="flex h-full flex-col bg-white pt-8">
      <div aria-hidden className="flex items-center gap-2 border-b border-slate-100 px-3 pb-2">
        <ChevronLeft className="h-4 w-4 text-[#0084FF]" />
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand to-[#8E0C2E] text-[12px] font-bold text-white">N</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[12px] font-semibold text-slate-900">Nokshi</span>
          <span className="block text-[10px] text-emerald-600">Active now</span>
        </span>
        <PhoneIcon className="h-4 w-4 text-[#0084FF]" />
        <Video className="h-4 w-4 text-[#0084FF]" />
      </div>
      <div className="min-h-0 flex-1">
        <ScaledChat visible={visible} typing={typing} />
      </div>
      <div aria-hidden className="flex items-center gap-2 px-3 pb-3 pt-1.5">
        <ImageIcon className="h-4 w-4 text-[#0084FF]" />
        <Mic className="h-4 w-4 text-[#0084FF]" />
        <span className="flex-1 rounded-full bg-[#F0F0F0] px-3 py-1.5 text-[11px] text-slate-400">Message</span>
        <SendHorizontal className="h-4 w-4 text-[#0084FF]" />
      </div>
    </div>
  );
}

const Phone = memo(function Phone({ videoRef, onEnded, onError, onTime, chatOn, visible, typing, still }) {
  return (
    // Height decides the size and the width follows from it, so the frame keeps a phone's shape on every screen.
    <div style={{ "--ph": "min(660px, 76vh, calc(100vh - 170px), calc(82vw * 2.03))", height: "var(--ph)", width: "calc(var(--ph) / 2.03)" }} className="relative box-border shrink-0 rounded-[2.8rem] bg-[#0B0D12] p-[9px] shadow-[0_40px_90px_-20px_rgba(0,0,0,.55)] ring-1 ring-white/20">
      <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-white">
        {(chatOn || !VIDEO) && <ChatScreen visible={visible} typing={typing} />}
        {VIDEO && !chatOn && (
          <video ref={videoRef} src={VIDEO.src} poster={VIDEO.poster} muted playsInline preload="auto" aria-hidden disablePictureInPicture onEnded={onEnded} onError={onError} onTimeUpdate={still ? undefined : event => onTime(event.currentTarget.currentTime)} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#0B0D12]" />
      </div>
    </div>
  );
});

const glow = "radial-gradient(60% 55% at 82% 0%,rgba(255,120,150,.28),transparent 70%)";
const dark = "linear-gradient(135deg,#4A0A1C 0%,#8E0C2E 38%,#C70A3A 62%,#2A0A15 100%)";
const hexPattern = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.09' stroke-width='1.2'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34zM28 100L0 84V50l28-16 28 16v34z'/%3E%3C/g%3E%3C/svg%3E\")";

export default function OrderJourney() {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Every movement follows an eased copy of the scroll position, so it glides instead of jumping with each wheel step.
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6, restDelta: 0.0005 });
  const videoRef = useRef(null);
  // "video": the recording plays. "chat": the coded chat carries on (or plays from the top if the video cannot play).
  const [mode, setMode] = useState(reduced || !VIDEO ? "chat" : "video");
  const [videoTime, setVideoTime] = useState(0);
  const [visible, setVisible] = useState(reduced ? script.length : CODED_FROM);
  const [typing, setTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [wide, setWide] = useState(true);
  const fromRef = useRef(CODED_FROM);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Scrolling only drives the card and phone moving into place. Once the phone has settled the recording plays by itself, then the chat
  // carries on, and everything starts over if the visitor scrolls back up above the section.
  useMotionValueEvent(scrollYProgress, "change", p => {
    setStarted(prev => (prev ? p >= 0.3 : p >= 0.52));
  });

  // The video cannot play (blocked, missing or broken): the coded chat plays the whole story instead.
  const videoFailed = () => {
    fromRef.current = 0;
    setVisible(0);
    setMode("chat");
  };

  useEffect(() => {
    if (reduced) return undefined;
    const video = videoRef.current;
    if (!started) {
      fromRef.current = CODED_FROM;
      setMode(VIDEO ? "video" : "chat");
      setVideoTime(0);
      setVisible(CODED_FROM);
      setTyping(false);
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      return undefined;
    }
    if (video) video.play().catch(videoFailed);
    return undefined;
  }, [started, reduced]);

  useEffect(() => {
    if (reduced || !started || mode !== "chat") return undefined;
    let timer;
    const step = i => {
      if (i >= script.length) return;
      const item = script[i];
      const theirs = item.t === "b" || item.t === "carousel" || item.t === "card" || item.t === "receipt" || item.t === "rating";
      const wait = theirs ? 600 + Math.min(900, (item.text ? item.text.length : 40) * 7) : item.t === "time" ? 250 : 650;
      setTyping(theirs);
      timer = setTimeout(() => {
        setTyping(false);
        setVisible(i + 1);
        timer = setTimeout(() => step(i + 1), 200);
      }, wait);
    };
    timer = setTimeout(() => step(fromRef.current), 500);
    return () => clearTimeout(timer);
  }, [started, mode, reduced]);

  // Plain functions, not range arrays: with arrays framer hands the work to the browser's native view timeline, which measures a pinned
  // (sticky) section wrongly and fades things at the wrong scroll position.
  const ramp = (p, a, b, from, to) => from + (to - from) * Math.min(1, Math.max(0, (p - a) / (b - a)));
  const phoneY = useTransform(progress, p => `${ramp(p, 0, 0.3, 58, 0)}vh`);
  // Moves with a transform (percent of the card width from the centre), not `left`, so scrolling never forces a layout.
  const phoneShift = useTransform(progress, p => `${ramp(p, 0.3, 0.5, 0, wide ? -21 : 0)}%`);
  const phoneScale = useTransform(progress, p => ramp(p, 0, 0.34, 1.14, 1));
  const cardScale = useTransform(progress, p => ramp(p, 0, 0.22, 0.92, 1));
  const introOpacity = useTransform(progress, p => ramp(p, 0.2, 0.38, 1, 0));
  const sideOpacity = useTransform(progress, p => ramp(p, 0.4, 0.55, 0, 1));
  const sideX = useTransform(progress, p => ramp(p, 0.4, 0.55, 48, 0));

  // While the recording plays the step follows its clock (the post is sent in the first second, then the products show).
  const phase = mode === "video" && !reduced ? (videoTime < 1 ? 0 : 1) : script[Math.max(0, visible - 1)].p;
  const done = mode === "chat" && visible >= script.length;

  const body = (
    <>
      <motion.div style={reduced ? undefined : { opacity: introOpacity }} className="pointer-events-none absolute inset-x-0 top-[7vh] z-10 px-6 text-center text-white">
        <h2 className="mx-auto max-w-[18ch] text-[clamp(1.9rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-.03em]">The all-new AI that runs every order is here</h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {[["Messenger", "Messenger"], ["Instagram", "Instagram"], ["WhatsApp", "WhatsApp"], ["Website", "Website chat"]].map(([id, label]) => (
            <span key={id} className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-xs font-semibold">
              {id === "Messenger" ? <Messenger aria-hidden variant="default" className="h-3.5 w-3.5" /> : <ChannelLogo name={id} className="h-3.5 w-3.5" />}
              {label}
            </span>
          ))}
        </div>
      </motion.div>

      <motion.div style={reduced ? undefined : { x: phoneShift, willChange: "transform" }} className="absolute inset-0 z-20 flex items-center justify-center">
        <motion.div style={reduced ? undefined : { y: phoneY, scale: phoneScale, willChange: "transform" }} className="transform-gpu"><Phone videoRef={videoRef} onEnded={() => setMode("chat")} onError={videoFailed} onTime={t => setVideoTime(t < 1 ? 0 : 2)} chatOn={mode === "chat"} visible={visible} typing={typing} still={!!reduced} /></motion.div>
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
      <section aria-label="An order from hello to review" className={`${interTight.className} bg-[#05060A] px-3 py-10 md:px-6`}>
        <div className="relative mx-auto h-[860px] max-w-[1400px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#4A0A1C] to-[#C70A3A]" style={{ backgroundImage: `${hexPattern}, ${glow}, ${dark}` }}>{body}</div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label="An order from hello to review" className={`${interTight.className} relative h-[250vh] bg-[#05060A] [overflow-anchor:none]`}>
      <div className="sticky top-0 h-screen pb-3 pt-20 md:pb-6 md:pt-24">
        <motion.div style={{ scale: cardScale, backgroundImage: `${hexPattern}, ${glow}, ${dark}` }} className="relative mx-3 h-full overflow-hidden rounded-[2rem] shadow-[0_40px_120px_-40px_rgba(242,13,69,.55)] ring-1 ring-white/10 md:mx-6 md:rounded-[2.5rem]">{body}</motion.div>
      </div>
    </section>
  );
}
