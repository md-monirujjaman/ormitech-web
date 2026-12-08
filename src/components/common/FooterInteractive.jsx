import Image from "next/image";
import Link from "next/link";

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
      <Image src="/images/ormitech-logo-dark.webp" alt="OrmiTech IT" width={480} height={135} className="h-14 w-auto object-contain" />
    </Link>
  );
}

const iconProps = { "aria-hidden": true, focusable: "false", viewBox: "0 0 24 24" };
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className: "h-4 w-4" };
const fill = "h-4 w-4 fill-current";

const ICONS = {
  Facebook: <svg {...iconProps} className={fill}><path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5z" /></svg>,
  Instagram: <svg {...iconProps} {...stroke}><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>,
  LinkedIn: <svg {...iconProps} className={fill}><path d="M6.94 8.5H4V19h2.94V8.5zM5.47 4a1.72 1.72 0 1 0 0 3.44 1.72 1.72 0 0 0 0-3.44zM20 12.82c0-2.96-1.58-4.34-3.68-4.34-1.7 0-2.46.94-2.88 1.6V8.5H10.5c.04.88 0 10.5 0 10.5h2.94v-5.86c0-.31.02-.63.11-.85.25-.63.82-1.28 1.78-1.28 1.25 0 1.75.96 1.75 2.36V19H20v-6.18z" /></svg>,
  YouTube: <svg {...iconProps} className={fill}><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z" /></svg>,
  X: <svg {...iconProps} className="h-3.5 w-3.5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
};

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
            {ICONS[name]}
          </a>
        </li>
      ))}
    </ul>
  );
}
