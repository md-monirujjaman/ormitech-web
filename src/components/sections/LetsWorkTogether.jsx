import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// The closing line of the contact page, set large like the footer's wordmark.
export default function LetsWorkTogether() {
  return (
    <section aria-labelledby="work-title" className={`${interTight.className} relative overflow-hidden border-t border-white/[.07] bg-[#05060A] py-20 sm:py-28`}>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.28),transparent)] blur-2xl" />
      <div className="container-x relative text-center">
        <h2 id="work-title" className="text-[clamp(46px,11vw,150px)] font-extrabold uppercase italic leading-[.9] tracking-[-0.045em]">
          <span className="block bg-gradient-to-b from-[#ffffff] to-[#b4b4bd] bg-clip-text pr-[.08em] text-transparent">Let’s work</span>
          <span className="block bg-gradient-to-r from-[#ffd9e1] via-[#FF6B8E] to-brand bg-clip-text pr-[.08em] text-transparent">
            together<span className="text-brand">.</span>
          </span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-7 text-white/55">Bring your customer chats into one place and let your team focus on selling.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={authLinks.register} className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_18px_36px_-16px_rgba(242,13,69,.9)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/40">
            Get started
            <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a href="mailto:contact@ormitechit.com" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-[14px] font-semibold text-white/85 transition-colors hover:border-brand/60 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/30">
            contact@ormitechit.com
          </a>
        </div>
      </div>
    </section>
  );
}
