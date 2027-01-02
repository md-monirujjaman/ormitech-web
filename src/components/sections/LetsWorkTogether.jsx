import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// The closing section of the contact page: the line set large in the empty upper part of the handshake picture.
export default function LetsWorkTogether() {
  return (
    <section aria-labelledby="work-title" className={`${interTight.className} relative overflow-hidden border-t border-white/[.07] bg-[#05060A] pb-16 pt-16 sm:pb-20 md:pt-10`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        {/* On phones the line sits above the picture; from md up it lies over the picture's dark top. */}
        <h2 id="work-title" className="relative z-10 px-4 text-center text-[clamp(46px,8.4vw,124px)] font-extrabold uppercase italic leading-[.92] tracking-[-0.045em] md:absolute md:inset-x-0 md:top-[2%]">
          <span className="block bg-gradient-to-b from-[#ffffff] to-[#b4b4bd] bg-clip-text pr-[.08em] text-transparent">Let’s work</span>
          <span className="block bg-gradient-to-r from-[#ffd9e1] via-[#FF6B8E] to-brand bg-clip-text pr-[.08em] text-transparent">
            together<span className="text-brand">.</span>
          </span>
        </h2>
        {/* `lighten` turns the picture's black into the page's own colour, so no edge shows around it. */}
        <div className="relative -mt-2 aspect-[4/3] mix-blend-lighten [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] md:mt-0 md:aspect-[1672/941]">
          <Image src="/images/handshake.webp" alt="Two business people shaking hands" fill sizes="(min-width: 1400px) 1400px, 100vw" draggable={false} className="select-none object-cover object-[50%_75%]" />
        </div>
      </div>

      <div className="container-x relative text-center">
        <p className="mx-auto max-w-md text-[15px] leading-7 text-white/60">Bring your customer chats into one place and let your team focus on selling.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
