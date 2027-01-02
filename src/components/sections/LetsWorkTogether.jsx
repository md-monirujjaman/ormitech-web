import Image from "next/image";
import { interTight } from "@/styles/fonts";

// The arms and hands in the picture, in the picture's own pixels (1672 x 941). The red line is hidden inside this shape, so it runs behind them.
const ARMS = "M0 268 L40 292 L130 335 L250 378 L515 448 L640 478 L700 468 L760 430 L850 418 L920 445 L1005 488 L1080 476 L1125 458 L1300 400 L1450 362 L1560 325 L1672 272 L1672 632 L1500 702 L1242 782 L1192 725 L1130 672 L1075 690 L1062 748 L1012 800 L962 802 L892 858 L792 862 L700 835 L640 762 L590 745 L530 668 L430 712 L405 742 L200 662 L0 610 Z";

// The closing section of the contact page: the line set large above the handshake picture.
export default function LetsWorkTogether() {
  return (
    <section aria-labelledby="work-title" className={`${interTight.className} relative overflow-hidden border-t border-white/[.07] bg-[#05060A] pb-6 pt-16 md:pt-14`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_65%)]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <h2 id="work-title" className="relative z-10 px-4 text-center text-[clamp(42px,7.6vw,112px)] font-extrabold uppercase leading-[.94]">
          <span className="block text-[.72em] font-medium tracking-[.01em] text-[#fff]">Let’s</span>
          <span className="block bg-gradient-to-b from-[#ffffff] to-[#c4c4cc] bg-clip-text text-[1.5em] tracking-[-0.02em] text-transparent">Work</span>
          <span className="block bg-gradient-to-r from-[#ffd9e1] via-[#FF6B8E] to-brand bg-clip-text tracking-[-0.015em] text-transparent">
            Together<span className="text-brand">.</span>
          </span>
        </h2>
        {/* `lighten` turns the picture's black into the page's own colour, so no edge shows around it. The picture is pulled up into
            its own empty top, under the heading. */}
        <div className="relative -mt-[6%] aspect-[4/3] mix-blend-lighten [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] md:-mt-[12%] md:aspect-[1672/941]">
          <Image src="/images/handshake.webp" alt="Two business people shaking hands" fill sizes="(min-width: 1400px) 1400px, 100vw" draggable={false} className="select-none object-cover object-[50%_75%]" />
          <svg aria-hidden viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
            <mask id="behind-arms" maskUnits="userSpaceOnUse" x="0" y="0" width="1672" height="941">
              <rect width="1672" height="941" fill="white" />
              <path d={ARMS} fill="black" />
            </mask>
            <path d="M-20 232 C190 205 340 385 620 405 S1010 520 1215 392 S1500 250 1692 176" mask="url(#behind-arms)" fill="none" stroke="#F20D45" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
