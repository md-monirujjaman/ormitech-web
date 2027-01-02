"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock3, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { ease } from "@/components/ui/Reveal";
import { business } from "@/data/business";
import { interTight } from "@/styles/fonts";

// Enquiry types that other pages can link to with /contact?topic=…
const TOPICS = {
  enterprise: { label: "Enterprise enquiry", subject: "Enterprise enquiry", message: "I’d like to discuss Enterprise pricing for my business." },
  addons: { label: "Add-on request", subject: "General enquiry", message: "I’d like to add the following add-on to my OrmiTech account: " }
};

const SUBJECTS = ["General enquiry", "Product demo", "Enterprise enquiry", "Support"];

const contactDetails = [
  { icon: MapPin, label: "Our office", lines: [{ text: business.address }] },
  { icon: Mail, label: "Email us", lines: [{ text: "contact@ormitechit.com", href: "mailto:contact@ormitechit.com" }, { text: "support@ormitechit.com", href: "mailto:support@ormitechit.com" }] },
  {
    icon: Phone,
    label: "Call us",
    lines: [
      { text: "+880 1407752887", href: "tel:+8801407752887" },
      { text: "+880 1814634028", href: "tel:+8801814634028" },
      { text: "+880 1568842688", href: "tel:+8801568842688" }
    ]
  },
  { icon: Clock3, label: "Working hours", lines: [{ text: "Open 24 hours, 7 days a week" }] }
];

const officeMapEmbedSrc = "https://maps.google.com/maps?q=22.8162085,89.5535809&z=17&hl=en&output=embed";
const officeMapLink = "https://www.google.com/maps/place/OrmiTechIT/@22.8162085,89.5535809,17z/data=!3m1!4b1!4m6!3m5!1s0xa8290600728005f3:0x44a5737122908db!8m2!3d22.8162085!4d89.5535809";

const rise = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } };
const view = { once: true, margin: "-60px" };

// The page is dark, so its colours are written here directly rather than left to the theme's re-mapping of light classes.
const fieldClass = "w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-[14px] text-white outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-white/35 hover:border-white/20 focus:border-brand/70 focus:bg-white/[.06] focus:ring-4 focus:ring-brand/15";
const labelClass = "mb-2 block text-[12px] font-semibold text-white/80";
const panel = "rounded-2xl border border-white/10 bg-[#0C0D12]";

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label} {required && <b className="text-brand">*</b>}
      </span>
      {children}
    </label>
  );
}

export default function Contact({ headingLevel: Heading = "h2" }) {
  const [status, setStatus] = useState({ type: "", text: "" });
  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messageRef = useRef(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    if (!requested || !TOPICS[requested]) return;
    setTopic(requested);
    setSubject(TOPICS[requested].subject);
    if (messageRef.current && !messageRef.current.value) messageRef.current.value = TOPICS[requested].message;
  }, []);

  async function submit(e) {
    e.preventDefault();
    // Keep a reference: React clears e.currentTarget once the handler awaits.
    const formElement = e.currentTarget;
    setIsSubmitting(true);
    setStatus({ type: "pending", text: "Sending…" });
    const payload = Object.fromEntries(new FormData(formElement).entries());
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Unable to send message");
      formElement.reset();
      setTopic("");
      setSubject("");
      setStatus({ type: "success", text: "Thanks — your message has been received. We’ll get back to you soon." });
    } catch {
      setStatus({ type: "error", text: "Something went wrong while sending your message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className={`${interTight.className} relative overflow-hidden bg-[#05060A] pb-16 pt-14 sm:pb-20 sm:pt-20`}>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(ellipse_at_top,rgba(242,13,69,.24),transparent_68%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-40 [background-image:radial-gradient(rgba(255,255,255,.14)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_70%)]" />

        <div className="container-x relative">
          {/* The page's opening: the title set large on its own, the ways to reach us follow below a thin rule. */}
          <motion.div variants={rise} initial="hidden" animate="show" className="relative flex min-h-[300px] flex-col items-center justify-center py-6 text-center sm:min-h-[380px]">
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[min(760px,100vw)] -translate-x-1/2 -translate-y-1/2 [background:radial-gradient(closest-side,rgba(242,13,69,.22),transparent)]" />
            <p className="relative inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-brand">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              Get in touch
            </p>
            <Heading className="relative mt-6 text-[clamp(52px,11vw,148px)] font-extrabold uppercase leading-[.92] tracking-[-0.035em]">
              <span className="bg-gradient-to-b from-[#ffffff] to-[#c4c4cc] bg-clip-text text-transparent">Contact</span>{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-[#ffd9e1] via-[#FF6B8E] to-brand bg-clip-text text-transparent">us<span className="text-brand">.</span></span>
            </Heading>
            <p className="relative mx-auto mt-6 max-w-xl text-[15px] leading-7 text-white/60 sm:text-base">
              Have a question about your channels, pricing or getting started? Send a message, call us or visit the office. We’re here to help.
            </p>
          </motion.div>
          <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />

          <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map(({ icon: Icon, label, lines }) => (
              <motion.li key={label} variants={rise}>
                <div className={`${panel} group h-full p-5 transition-[transform,border-color,box-shadow] duration-300 hover:border-brand/50 hover:shadow-[0_24px_48px_-30px_rgba(242,13,69,.8)] motion-safe:hover:-translate-y-1`}>
                  <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[.14em] text-white/45">{label}</p>
                  <div className="mt-2 space-y-0.5">
                    {lines.map(({ text, href }) =>
                      href ? (
                        <a key={text} href={href} className="block break-words text-[13.5px] font-medium leading-6 text-white/85 transition-colors hover:text-brand">{text}</a>
                      ) : (
                        <p key={text} className="text-[13.5px] leading-6 text-white/75">{text}</p>
                      )
                    )}
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.6, ease }} className={`${panel} relative min-h-[360px] overflow-hidden`}>
              <iframe title="OrmiTech IT office location" src={officeMapEmbedSrc} className="absolute inset-0 h-full w-full border-0 [filter:invert(.9)_hue-rotate(180deg)_saturate(.75)]" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
              <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C0D12]/95 p-3.5 backdrop-blur">
                <span className="flex min-w-0 items-center gap-3">
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white"><MapPin className="h-4 w-4" /></span>
                  <span className="min-w-0 leading-tight">
                    <span className="block text-[13.5px] font-semibold text-white">OrmiTech IT office</span>
                    <span className="mt-0.5 block text-[12px] text-white/55">{business.address}</span>
                  </span>
                </span>
                <a href={officeMapLink} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:border-brand hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60">
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </motion.div>

            <motion.form onSubmit={submit} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.6, delay: 0.08, ease }} className={`${panel} relative overflow-hidden p-5 shadow-[0_40px_80px_-50px_rgba(242,13,69,.7)] sm:p-8`}>
              <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-[#FF5C85] to-[#C1093A]" />
              <h2 className="text-[24px] font-bold tracking-[-0.025em] text-white">Send us a message</h2>
              <p className="mt-1.5 text-[13.5px] leading-6 text-white/55">Fill in the form and we’ll get back to you as soon as possible.</p>

              {topic && (
                <>
                  <input type="hidden" name="topic" value={topic} />
                  <p className="mt-5 inline-flex rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-[#FDA4AF]">{TOPICS[topic].label}</p>
                </>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" required>
                  <input name="name" required maxLength="100" placeholder="Enter your full name" className={fieldClass} />
                </Field>
                <Field label="Email address" required>
                  <input name="email" required type="email" maxLength="254" placeholder="Enter your email address" className={fieldClass} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Phone number">
                    <input name="phone" type="tel" maxLength="30" placeholder="Enter your phone number" className={fieldClass} />
                  </Field>
                </div>
              </div>

              <fieldset className="mt-5">
                <legend className={labelClass}>
                  Subject <b className="text-brand">*</b>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SUBJECTS.map((item, index) => (
                    <label key={item} className="cursor-pointer">
                      <input type="radio" name="subject" value={item} required={index === 0} checked={subject === item} onChange={() => setSubject(item)} className="peer sr-only" />
                      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-[13px] font-medium text-white/70 transition-[background-color,border-color,color,box-shadow,transform] duration-200 hover:border-brand/40 hover:text-white peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-checked:shadow-[0_12px_22px_-12px_rgba(242,13,69,.8)] peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20 motion-safe:peer-checked:scale-[1.03]">{item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="mt-5 block">
                <span className={labelClass}>
                  Your message <b className="text-brand">*</b>
                </span>
                <textarea ref={messageRef} name="message" required maxLength="3000" rows="5" placeholder="Tell us about your project or question..." className={`${fieldClass} resize-y`} />
              </label>

              <button disabled={isSubmitting} className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand px-5 py-4 text-[14.5px] font-semibold text-white shadow-[0_18px_36px_-16px_rgba(242,13,69,.8)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-brand2 hover:shadow-[0_24px_42px_-16px_rgba(242,13,69,.9)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
                <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 motion-safe:group-hover:animate-shine" />
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...
                  </>
                ) : (
                  <>
                    Send message <Send size={15} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-[12px] leading-5 text-white/45">
                Privacy or data deletion requests: <a href="mailto:support@ormitechit.com" className="font-semibold text-white/80 underline underline-offset-2">support@ormitechit.com</a>. See the <a href="/privacy" className="font-semibold text-white/80 underline underline-offset-2">Privacy Policy</a> and <a href="/data-deletion" className="font-semibold text-white/80 underline underline-offset-2">Data Deletion Instructions</a>.
              </p>

              <AnimatePresence mode="wait">
                {status.text && status.type !== "pending" && (
                  <motion.p
                    key={status.type}
                    role="status"
                    initial={{ opacity: 0, y: 8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className={`mt-4 flex items-start gap-2 overflow-hidden rounded-xl px-4 py-3 text-[13px] leading-5 ${status.type === "success" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}
                  >
                    {status.type === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
