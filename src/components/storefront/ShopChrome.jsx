"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { shopPath } from "@/lib/shop";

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

function Links({ shop, className }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Shop" className={className}>
      {linksOf(shop.slug).map(link => {
        const active = link.label === "Home" ? pathname === link.href : pathname === link.href || (link.label === "Products" && pathname?.startsWith(shopPath(shop.slug, "product") + "/"));
        return (
          <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"}`}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function ShopHeader({ shop }) {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between md:px-6">
        <Brand shop={shop} />
        <Links shop={shop} className="-mx-1 flex gap-1 overflow-x-auto [scrollbar-width:none]" />
      </div>
    </header>
  );
}

export function PoweredBy() {
  return (
    <p className="mt-8 flex items-center justify-center gap-2 pb-6 text-sm text-neutral-500">
      Powered by
      <a href="https://www.ormitechit.com" aria-label="OrmiTech IT">
        <img src="/images/ormitech-logo.webp" alt="OrmiTech IT" width={1897} height={275} className="h-4 w-auto" />
      </a>
    </p>
  );
}

export function ShopFooter({ shop }) {
  return (
    // Extra room at the bottom on a phone: the product page's Buy Now bar sits over it.
    <footer className="mt-12 border-t border-neutral-200 bg-neutral-50 pb-24 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 pt-8 sm:flex-row sm:justify-between md:px-6">
        <Brand shop={shop} />
        <Links shop={shop} className="flex flex-wrap justify-center gap-1" />
      </div>
      <PoweredBy />
    </footer>
  );
}
