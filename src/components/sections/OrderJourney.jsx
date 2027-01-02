"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCheck, ChevronLeft, ImageIcon, Mic, Phone as PhoneIcon, Play, SendHorizontal, Star, Video } from "lucide-react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// "The all-new AI that runs every order is here": a red band with a phone in the middle, where a chat plays from "Assalamualaikum" to
// the review while the section is on screen. It is an illustration of the product, not live data; "Nokshi" is an invented shop.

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

// To show a recording in the phone instead of the coded chat, put the file in public/videos and name it here, for example
// { src: "/videos/order-journey.mp4", poster: "/videos/order-journey-poster.jpg" }.
const VIDEO = null;

// How long the finished chat stays before it starts over.
const REPLAY_AFTER = 6000;

const CODED_WIDTH = 300;

// The chat is designed for a 300px wide screen and scaled to whatever width the phone has.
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

// Width drives the size, and the height follows from it, so the frame keeps a phone's shape in every browser.
function Phone({ children }) {
  return (
    <div style={{ "--pw": "min(310px, 80vw)", width: "var(--pw)", height: "calc(var(--pw) * 2.03)" }} className="relative box-border rounded-[2.8rem] bg-[#0B0D12] p-[9px] shadow-[0_50px_90px_-30px_rgba(0,0,0,.75)] ring-1 ring-white/15">
      <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-white">
        {children}
        <div aria-hidden className="absolute left-1/2 top-2 z-10 h-[18px] w-[76px] -translate-x-1/2 rounded-full bg-[#0B0D12]" />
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
  const inView = useInView(ref, { amount: 0.4 });
  const [visible, setVisible] = useState(1);
  const [typing, setTyping] = useState(false);

  // One step at a time while the phone is on screen; off screen it waits where it is. The shop "types" before each of its replies.
  useEffect(() => {
    if (reduced || VIDEO || !inView) return undefined;
    if (visible >= script.length) {
      const replay = setTimeout(() => setVisible(1), REPLAY_AFTER);
      return () => clearTimeout(replay);
    }
    const item = script[visible];
    const theirs = item.t === "b" || item.t === "carousel" || item.t === "card" || item.t === "receipt" || item.t === "rating";
    const wait = theirs ? 600 + Math.min(900, (item.text ? item.text.length : 40) * 7) : item.t === "time" ? 250 : 750;
    setTyping(theirs);
    const timer = setTimeout(() => {
      setTyping(false);
      setVisible(visible + 1);
    }, wait);
    return () => clearTimeout(timer);
  }, [visible, inView, reduced]);

  const shown = reduced ? script.length : visible;
  const phase = script[shown - 1].p;

  return (
    <section aria-labelledby="order-journey-title" className={`${interTight.className} relative overflow-hidden text-white`} style={{ backgroundImage: `${hexPattern}, ${glow}, ${dark}` }}>
      <div className="container-x flex flex-col items-center py-14 text-center sm:py-20">
        <div ref={ref}>
          <Phone>
            {VIDEO ? (
              <video src={VIDEO.src} poster={VIDEO.poster} autoPlay={!reduced} loop muted playsInline aria-label="An order taken in chat" className="h-full w-full object-cover" />
            ) : (
              <ChatScreen visible={shown} typing={typing && !reduced} />
            )}
          </Phone>
        </div>

        {!VIDEO && <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[12.5px] font-semibold ring-1 ring-white/20"><CheckCheck aria-hidden className="h-4 w-4" />{phases[phase]}</p>}

        <h2 id="order-journey-title" className="mt-7 max-w-[18ch] text-[clamp(1.9rem,4.4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-.03em] [text-wrap:balance]">The all-new AI that runs every order is here</h2>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/85 sm:text-base">From the first hello to the five-star review, the AI answers in your tone, shows your products, takes the order and keeps the customer updated.</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {[["Messenger", "Messenger"], ["Instagram", "Instagram"], ["WhatsApp", "WhatsApp"], ["Website", "Website chat"]].map(([id, label]) => (
            <span key={id} className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold">
              <ChannelLogo name={id} className="h-3.5 w-3.5" />
              {label}
            </span>
          ))}
        </div>

        <a href={authLinks.register} className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#fff] py-2 pl-7 pr-2 text-sm font-semibold text-[#0B0D12] shadow-[0_18px_40px_-14px_rgba(0,0,0,.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60">
          Start free
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white"><ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
        </a>
      </div>
    </section>
  );
}
