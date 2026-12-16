"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Bot, Boxes, Clock3, Handshake, Languages, Mail, MapPin, MessagesSquare, Phone, ShoppingBag, Sparkles, Truck } from "lucide-react";
import ChannelLogo from "@/components/common/ChannelLogo";
import { fadeUp, stagger, viewOnce, Pill, DotGrid } from "@/components/sections/kit";
import SectionHeading, { IconTile } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { interTight } from "@/styles/fonts";

const channels = ["Facebook", "Instagram", "WhatsApp", "Website"];

const stats = [
  { value: 4, label: "Channels in one inbox" },
  { value: 24, suffix: "/7", label: "AI that keeps answering" },
  { value: 100, suffix: "%", label: "Human handover, any time" },
  { text: "৳ BDT", label: "Priced in Bangladeshi taka" }
];

const story = [
  { when: "9 September 2026", title: "OrmiTech begins", body: "We saw Bangladeshi businesses selling through chat while juggling four apps, missing night-time messages and retyping the same answers. We started building one place for all of it." },
  { when: "12 November 2026", title: "Registered as OrmiTech IT", body: `Licensed in Khulna under trade licence no. ${business.tradeLicenseNo}, issued by ${business.tradeLicenseAuthority}.` },
  { when: "Today", title: "One workspace for every conversation", body: "A shared inbox for WhatsApp, Messenger, Instagram and website chat, AI replies from the business's own catalogue, orders, leads and delivery tracking, with a person ready to step in." }
];

const doing = [
  { icon: MessagesSquare, title: "One shared inbox", body: "Facebook, Instagram, WhatsApp and website chat in a single place, so nothing is missed and the team never switches apps." },
  { icon: Bot, title: "AI that knows your shop", body: "Replies grounded in your products, prices and policies, with a clean handover to a person whenever it matters." },
  { icon: ShoppingBag, title: "Orders from chat", body: "Take orders, capture leads and keep customers together with their conversations, the way local businesses really sell." },
  { icon: Truck, title: "Delivery, tracked", body: "Send orders to couriers and follow them without leaving the workspace." },
  { icon: Languages, title: "Bangla and English", body: "Built for threads where customers switch between Bangla, Banglish and English mid-sentence." },
  { icon: Boxes, title: "Pay for what you use", body: "Plans in taka, plus AI credits you top up only when you need them." }
];

const values = [
  { icon: Handshake, title: "Built for local selling", body: "Cash on delivery, mobile wallets and chat-first orders are the default, not an afterthought." },
  { icon: BadgeCheck, title: "Honest by default", body: "We say plainly what the product does today, what it costs and how to get your money back." },
  { icon: Sparkles, title: "AI with a human behind it", body: "The AI handles the repeated questions. Your team keeps control and can step in at any moment." }
];

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    const controls = animate(0, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: latest => setShown(Math.round(latest)) });
    return () => controls.stop();
  }, [seen, value]);
  return <span ref={ref}>{shown}{suffix}</span>;
}

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className={interTight.className}>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10 pb-20 pt-36 sm:pb-24">
          <div aria-hidden className="absolute inset-0 grid-bg opacity-30" />
          <div aria-hidden className="red-glow absolute -right-40 top-10 h-[500px] w-[500px] opacity-60" />
          <DotGrid className="right-[8%] top-40 hidden lg:grid" cols={6} rows={5} />
          <motion.div variants={stagger(0.1, 0.05)} initial="hidden" animate="show" className="container-x relative max-w-4xl">
            <motion.div variants={fadeUp}><Pill>Company</Pill></motion.div>
            <motion.h1 variants={fadeUp} className="mt-6 text-5xl font-black tracking-[-.045em] [text-wrap:balance] sm:text-6xl lg:text-7xl">
              Every conversation. <span className="text-brand">One workspace.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              {business.name} is a software company in Khulna, Bangladesh. We build OrmiTech, the shared inbox that lets a business answer customers on WhatsApp, Messenger, Instagram and its website, with AI to help and people in control.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_36px_-16px_rgba(242,13,69,.7)] transition-transform duration-300 hover:-translate-y-0.5">
                Talk to us <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.06] px-6 py-3.5 text-[15px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5">See pricing</Link>
            </motion.div>
            <motion.ul variants={fadeUp} className="mt-10 flex items-center gap-3" aria-label="Channels">
              {channels.map((name, index) => (
                <motion.li key={name} animate={{ y: [0, -5, 0] }} transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }} className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-[0_14px_30px_-16px_rgba(13,27,61,.35)] ring-1 ring-slate-100">
                  <ChannelLogo name={name} className="h-6 w-6" />
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </section>

        {/* Numbers */}
        <section className="bg-[#05060A] py-12 sm:py-14">
          <motion.dl variants={stagger(0.08, 0)} initial="hidden" whileInView="show" viewport={viewOnce} className="container-x grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map(item => (
              <motion.div key={item.label} variants={fadeUp} className="flex flex-col-reverse items-center text-center">
                <dt className="mt-1.5 text-[12.5px] font-medium uppercase tracking-[.12em] text-white/45">{item.label}</dt>
                <dd className="text-4xl font-black tracking-[-.03em] text-white sm:text-5xl">{item.text ?? <Counter value={item.value} suffix={item.suffix} />}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </section>

        {/* Story */}
        <section className="py-20 sm:py-24" aria-labelledby="story-title">
          <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewOnce} className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading id="story-title" eyebrow="Our story" title="Bangladeshi businesses sell in chat. We built the workspace for it." description="Customers expect an answer in minutes. Owners were answering from four apps, at all hours, with the same replies about price, stock and delivery. OrmiTech puts it all in one place." />
            </motion.div>
            <ol className="relative space-y-8 border-l border-dashed border-brand/30 pl-8">
              {story.map((item, index) => (
                <motion.li key={item.when} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={viewOnce} transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }} className="relative">
                  <span aria-hidden className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white ring-4 ring-brand/15">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                  </span>
                  <p className="text-[12px] font-bold uppercase tracking-[.16em] text-brandInk">{item.when}</p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-[-.02em] text-navy">{item.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-7 text-slate-600">{item.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we do */}
        <section className="border-y border-white/[.06] bg-slate-50/70 py-20 sm:py-24" aria-labelledby="do-title">
          <div className="container-x">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewOnce}>
              <SectionHeading id="do-title" align="center" eyebrow="What we do" title="Everything a chat-first business needs" />
            </motion.div>
            <motion.ul variants={stagger(0.07, 0.05)} initial="hidden" whileInView="show" viewport={viewOnce} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {doing.map(item => (
                <motion.li key={item.title} variants={fadeUp} className="group rounded-3xl border border-white bg-white p-6 shadow-[0_1px_2px_rgba(13,27,61,.05),0_24px_50px_-32px_rgba(13,27,61,.25)] ring-1 ring-slate-100 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(242,13,69,.35)]">
                  <IconTile icon={item.icon} interactive />
                  <h3 className="mt-5 text-lg font-bold tracking-[-.015em] text-navy">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.body}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 sm:py-24" aria-labelledby="values-title">
          <div className="container-x">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewOnce}>
              <SectionHeading id="values-title" eyebrow="How we work" title="Three things we hold to" />
            </motion.div>
            <motion.ul variants={stagger(0.1, 0.05)} initial="hidden" whileInView="show" viewport={viewOnce} className="mt-10 grid gap-5 md:grid-cols-3">
              {values.map(item => (
                <motion.li key={item.title} variants={fadeUp} className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D12] p-7 text-white">
                  <span aria-hidden className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                  <item.icon className="relative h-7 w-7 text-brand2" strokeWidth={1.8} />
                  <h3 className="relative mt-5 text-xl font-bold tracking-[-.02em]">{item.title}</h3>
                  <p className="relative mt-2 text-[15px] leading-7 text-white/60">{item.body}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Company details */}
        <section className="pb-20 sm:pb-24" aria-labelledby="details-title">
          <div className="container-x">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewOnce} className="overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-[0_40px_80px_-50px_rgba(13,27,61,.35)] ring-1 ring-slate-100">
              <div className="grid lg:grid-cols-[1fr_1fr]">
                <div className="p-8 sm:p-10">
                  <SectionHeading id="details-title" size="sm" eyebrow="Company details" title={business.name} />
                  <dl className="mt-7 space-y-5 text-[15px]">
                    <div className="flex gap-3.5"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><div><dt className="font-semibold text-navy">Trade licence</dt><dd className="text-slate-600">No. {business.tradeLicenseNo} · {business.tradeLicenseAuthority}<br />Valid until {business.tradeLicenseValidUntil}</dd></div></div>
                    <div className="flex gap-3.5"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><div><dt className="font-semibold text-navy">Office</dt><dd className="text-slate-600">{business.address}</dd></div></div>
                    <div className="flex gap-3.5"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><div><dt className="font-semibold text-navy">Phone</dt><dd className="text-slate-600">{business.phones.map((phone, i) => <span key={phone}>{i > 0 && " · "}<a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-brand">{phone}</a></span>)}</dd></div></div>
                    <div className="flex gap-3.5"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><div><dt className="font-semibold text-navy">Email</dt><dd className="text-slate-600"><a href={`mailto:${business.contactEmail}`} className="hover:text-brand">{business.contactEmail}</a> · <a href={`mailto:${business.email}`} className="hover:text-brand">{business.email}</a></dd></div></div>
                    <div className="flex gap-3.5"><Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><div><dt className="font-semibold text-navy">Hours</dt><dd className="text-slate-600">Open 24 hours, 7 days a week</dd></div></div>
                  </dl>
                </div>
                <div className="relative min-h-[280px] bg-slate-100">
                  <iframe title="OrmiTech IT office on the map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=22.8162085,89.5535809&z=16&output=embed" className="absolute inset-0 h-full w-full border-0 [filter:invert(.92)_hue-rotate(180deg)_saturate(.6)]" />
                </div>
              </div>
            </motion.div>
            <p className="mt-6 text-center text-sm text-slate-500">
              Read our <Link href="/terms" className="font-semibold text-brandInk hover:underline">Terms</Link>, <Link href="/privacy" className="font-semibold text-brandInk hover:underline">Privacy</Link>, <Link href="/refund-policy" className="font-semibold text-brandInk hover:underline">Return &amp; Refund</Link> and <Link href="/delivery-policy" className="font-semibold text-brandInk hover:underline">Delivery</Link> policies.
            </p>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
