"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { countOf } from "@/lib/cartItems.mjs";
import { shopPath } from "@/lib/shop";
import { useCart } from "@/lib/useCart";

const linksOf = slug => [
  { href: shopPath(slug), label: "Home" },
  { href: shopPath(slug, "products"), label: "Products" },
  { href: shopPath(slug, "track"), label: "Track order" }
];

function Brand({ shop }) {
  return (
    <Link href={shopPath(shop.slug)} className="flex min-w-0 items-center gap-2.5">
      {shop.logoUrl ? (
        <img src={shop.logoUrl} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-neutral-200" />
      ) : (
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-neutral-900 text-lg font-bold text-white">{Array.from(shop.name)[0]?.toUpperCase()}</span>
      )}
      <span className="truncate text-lg font-extrabold tracking-tight">{shop.name}</span>
    </Link>
  );
}

function Links({ shop, className, plain = false }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Shop" className={className}>
      {linksOf(shop.slug).map(link => {
        const active = link.label === "Home" ? pathname === link.href : pathname === link.href || (link.label === "Products" && pathname?.startsWith(shopPath(shop.slug, "product") + "/"));
        return (
          <Link key={link.href} href={link.href} aria-current={active && !plain ? "page" : undefined} className={plain ? "shrink-0 px-3 py-1 text-sm text-neutral-600 hover:text-neutral-900 hover:underline" : `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"}`}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

function CartLink({ slug }) {
  const [items] = useCart(slug);
  const count = countOf(items);
  return (
    <Link href={shopPath(slug, "cart")} aria-label={`Cart, ${count} items`} data-cart className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-neutral-200 hover:border-neutral-900">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
        <path d="M2 3h3l2.5 12h11l2.5-8H6" />
      </svg>
      {count > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs font-bold leading-5 text-white">{count}</span>}
    </Link>
  );
}

// Header and footer share one row: the brand on the left, the menu in the middle of the page, one thing on the right.
const ROW = "mx-auto flex max-w-6xl flex-col gap-2 px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4 md:px-6";
const MENU = "flex justify-center gap-1 overflow-x-auto [scrollbar-width:none]";

export function ShopHeader({ shop }) {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className={`${ROW} py-3`}>
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Brand shop={shop} />
          <span className="md:hidden"><CartLink slug={shop.slug} /></span>
        </div>
        <Links shop={shop} className={MENU} />
        <span className="hidden justify-self-end md:block"><CartLink slug={shop.slug} /></span>
      </div>
    </header>
  );
}

export function PoweredBy({ className = "" }) {
  return (
    <p className={`flex items-center justify-center gap-2 text-sm text-neutral-500 ${className}`}>
      Powered by
      <a href="https://www.ormitechit.com" aria-label="OrmiTech IT">
        <img src="/images/ormitech-logo.webp" alt="OrmiTech IT" width={1897} height={275} className="h-4 w-auto" />
      </a>
    </p>
  );
}

export function ShopFooter({ shop }) {
  // Only a product page has a Buy Now bar over the bottom of a phone screen; elsewhere the footer ends where it ends.
  const buyBar = usePathname()?.startsWith(shopPath(shop.slug, "product") + "/");
  return (
    // Extra room at the bottom on a phone: the product page's Buy Now bar sits over it.
    <footer className={`mt-10 border-t border-neutral-200 bg-white ${buyBar ? "pb-36 md:pb-0" : ""}`}>
      <div className={`${ROW} items-center py-3`}>
        <Brand shop={shop} />
        <Links shop={shop} className={MENU} plain />
        <span className="md:justify-self-end"><PoweredBy /></span>
      </div>
    </footer>
  );
}
