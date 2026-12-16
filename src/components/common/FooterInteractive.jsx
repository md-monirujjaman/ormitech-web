import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, X, Youtube } from "@thesvg/react";

const isExternal = href => /^(https?:|mailto:)/.test(href);
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F43F5E]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090D]";

// Footer text link: a small crimson dot fades in beside it and the text turns white on hover or keyboard focus.
export function FooterLink({ href, children }) {
  const Tag = isExternal(href) ? "a" : Link;
  return (
    <Tag href={href} className={`group inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-white focus-visible:text-white ${ring}`}>
      <span aria-hidden className="h-1 w-1 rounded-full bg-[#F43F5E] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
      {children}
    </Tag>
  );
}

// The real OrmiTech logo (the white-lettered copy used on dark backgrounds), linking home.
export function FooterBrand() {
  return (
    <Link href="/" aria-label="OrmiTech IT home" className={`inline-flex w-fit rounded-xl ${ring}`}>
      <Image src="/images/ormitech-logo-dark.webp" alt="OrmiTech IT" width={1897} height={272} className="h-8 w-auto object-contain" />
    </Link>
  );
}

// Full-colour brand marks on a white chip: they stay crisp and recognisable at small sizes on the dark footer.
const BRANDS = { Facebook: Facebook, Instagram: Instagram, LinkedIn: Linkedin, YouTube: Youtube, X: X };

// Social tiles: lift on hover and fill with the crimson glow.
export function FooterSocials({ profiles }) {
  return (
    <ul className="flex flex-wrap items-center gap-2.5">
      {profiles.map(([name, href]) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`OrmiTech on ${name}`}
            className={`flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/10 bg-gradient-to-b from-white/[.06] to-white/[.02] text-[#E4E4E7] shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_4px_12px_-4px_rgba(0,0,0,.5)] transition duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/65 hover:from-[#E11D48]/25 hover:to-[#9E1F38]/15 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_8px_20px_-6px_rgba(225,29,72,.45)] focus-visible:-translate-y-0.5 focus-visible:border-[#E11D48]/65 focus-visible:text-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${ring}`}
          >
            {/* Inline colour on purpose: dark pages re-map the `bg-white` utility, which turned this chip dark and made the black X mark vanish. */}
            <span className="flex h-6 w-6 items-center justify-center rounded-md" style={{ backgroundColor: "#fff" }}>
              {(() => { const Brand = BRANDS[name]; return <Brand aria-hidden variant="default" className="h-4 w-4" />; })()}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
