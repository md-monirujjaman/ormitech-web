"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, LogIn, Menu, X } from "lucide-react";
import NavIcon from "@/components/common/NavIcon";
import ButtonLink from "@/components/common/ButtonLink";
import { appLinks, authLinks } from "@/data/site";
import { interTight } from "@/styles/fonts";

// Each dropdown entry is [label, href, icon, one-line description].
const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Product",
    children: [
      ["Product Overview", "/product", "overview", "Everything OrmiTech IT offers"],
      ["AI Customer Support", "/product/ai-customer-support", "ai", "AI replies around the clock"],
      ["Omnichannel Inbox", "/product/omnichannel-inbox", "inbox", "Every channel in one inbox"],
      ["Lead & Order Management", "/product/lead-order-management", "orders", "Track leads and orders"]
    ]
  },
  {
    label: "Features",
    children: [
      ["AI Chatbot", "/features/ai-chatbot", "chatbot", "Answers the routine questions"],
      ["Human Handover", "/features/human-handover", "handover", "Pass chats to your team"],
      ["Automation", "/features/automation", "automation", "Routing, tags and follow-ups"],
      ["Team Collaboration", "/features/team-collaboration", "team", "Assign chats and share notes"],
      ["Analytics", "/features/analytics", "analytics", "Response time and lead flow"]
    ]
  },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    children: [
      ["Blog", "/blog", "blog", "Guides and updates"],
      ["Documentation", appLinks.docs, "docs", "Set up and learn"],
      ["FAQ", "/faq", "faq", "Quick answers"]
    ]
  },
  { label: "Contact", href: "/contact" }
];

// "Get started" with a bright light that travels around its border.
function GlowBorder({ className = "", children }) {
  return (
    <span className={`relative inline-flex overflow-hidden rounded-[10px] bg-brand/30 p-[2px] ${className}`}>
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-[100%] [background:conic-gradient(from_0deg,transparent_0_60%,rgba(255,200,214,.9)_82%,#fff_100%)] motion-safe:animate-[spin_2.6s_linear_infinite]"
      />
      <span className="relative flex w-full">{children}</span>
    </span>
  );
}

const isExternal = href => href.startsWith("http");

const triggerClass = (active, dark) =>
  `relative isolate inline-flex items-center gap-1 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${active ? (dark ? "text-white" : "text-brandInk") : dark ? "text-white/70 hover:text-white" : "text-slate-700 hover:text-[#0B0D12]"}`;

// Pills behind the nav items: a soft grey one follows the pointer, a pink one marks the page you are on.
function NavPills({ active, hovered, dark }) {
  return (
    <>
      {hovered && !active && <motion.span layoutId="nav-hover-pill" aria-hidden className={`absolute inset-0 -z-10 rounded-full ${dark ? "bg-white/10" : "bg-slate-100"}`} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
      {active && <span aria-hidden className={`absolute inset-0 -z-10 rounded-full ${dark ? "bg-brand/25" : "bg-brand/10"} shadow-[inset_0_0_0_1px_rgba(242,13,69,.16)]`} />}
    </>
  );
}

// One row in the desktop dropdown: icon tile, title and a short line. Internal links use next/link, external ones a plain anchor.
function DropdownLink({ label, href, icon, text, dark }) {
  const Tag = isExternal(href) ? "a" : Link;
  return (
    <Tag href={href} className={`group/link flex items-center gap-3.5 rounded-xl p-3 transition-colors ${dark ? "hover:bg-white/[.06]" : "hover:bg-[#FFF3F6]"} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30`}>
      <NavIcon name={icon} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:ring-brand/40 motion-safe:group-hover/link:scale-105" />
      <span className="min-w-0 leading-tight">
        <span className={`block text-[13.5px] font-semibold transition-colors ${dark ? "text-white group-hover/link:text-brand2" : "text-[#0B0D12] group-hover/link:text-brandInk"}`}>{label}</span>
        <span className={`mt-0.5 block truncate text-[12px] font-normal ${dark ? "text-white/50" : "text-slate-500"}`}>{text}</span>
      </span>
    </Tag>
  );
}

// `dark` is only passed from the home page: black bar that floats and shrinks once the page is scrolled.
export default function Navbar({ dark = true, home = false }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [pillHover, setPillHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [openGroups, setOpenGroups] = useState({});
  const menuId = useId();
  const compact = dark && scrolled && !pillHover;

  const isActive = href => pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));

  const isItemActive = item => {
    if (item.href && isActive(item.href)) return true;
    if (item.children) return item.children.some(([, href]) => !isExternal(href) && isActive(href));
    return false;
  };

  useEffect(() => {
    if (!dark) return undefined;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dark]);

  useEffect(() => {
    setOpen(false);
    setOpenGroups({});
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggleGroup = label => {
    setOpenGroups(value => ({ ...value, [label]: !value[label] }));
  };

  return (
    <>
    {dark && !home && <span hidden className="dark-flag" />}
    <header onMouseEnter={() => dark && setPillHover(true)} onMouseLeave={() => setPillHover(false)} className={`${interTight.className} fixed inset-x-0 z-50 mx-auto backdrop-blur-xl ${dark ? `transition-[top,width,border-radius,background-color,box-shadow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${`top-4 rounded-full border border-white/10 bg-[#0A0B10]/75 shadow-[0_20px_60px_-24px_rgba(242,13,69,.5)] max-lg:w-[94%] ${compact ? "lg:w-[640px]" : "lg:w-[min(98%,1320px)]"}`}` : "top-0 border-b border-slate-200/70 bg-white/90"}`}>
      <div className={`${dark ? "px-4 sm:px-6" : "container-x"} flex ${dark ? "h-[68px]" : "h-20"} transition-[height] duration-700 items-center justify-between gap-6`}>
        <Link href="/" aria-label="OrmiTech home" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
          {dark ? <Image src="/images/ormitech-wordmark.png" alt="OrmiTech IT" width={1897} height={272} className={`w-auto object-contain transition-[height] duration-700 h-[22px]`} priority /> : <Image src="/images/ormitech-logo.webp" alt="OrmiTech IT" width={1897} height={275} className="h-7 w-auto object-contain" priority />}
        </Link>

        <nav aria-label="Main" className={`hidden lg:block transition-[opacity,max-width] duration-500 ${compact ? "pointer-events-none max-w-0 overflow-hidden opacity-0" : "max-w-[800px] opacity-100"}`}>
          <ul className="flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
            {navItems.map(item => {
              const active = isItemActive(item);

              if (!item.children) {
                return (
                  <li key={item.label} onMouseEnter={() => setHovered(item.label)} onFocus={() => setHovered(item.label)}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={triggerClass(active, dark)}>
                      <NavPills active={active} hovered={hovered === item.label} dark={dark} />
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="group relative" onMouseEnter={() => setHovered(item.label)} onFocus={() => setHovered(item.label)}>
                  {item.href ? (
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={triggerClass(active, dark)}>
                      <NavPills active={active} hovered={hovered === item.label} dark={dark} />
                      {item.label}
                      <ChevronDown aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                    </Link>
                  ) : (
                    <button type="button" aria-haspopup="true" className={triggerClass(active, dark)}>
                      <NavPills active={active} hovered={hovered === item.label} dark={dark} />
                      {item.label}
                      <ChevronDown aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                    </button>
                  )}

                  <div className="invisible fixed left-0 right-0 top-20 z-50 grid grid-rows-[0fr] opacity-0 shadow-[0_24px_55px_-24px_rgba(13,27,61,.3)] transition-[grid-template-rows,opacity,visibility] duration-200 ease-out group-hover:visible group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:duration-1000 group-hover:ease-[cubic-bezier(.22,1,.36,1)] group-focus-within:visible group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-focus-within:duration-1000 group-focus-within:ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none">
                    <div className="min-h-0 overflow-hidden"><div className={`border-y pt-2 backdrop-blur-xl ${dark ? "border-white/10 bg-[#0A0B10]/95" : "border-slate-200/80 bg-white/95"}`}>
                    <div className="container-x relative grid grid-cols-2 gap-2 pb-3 pt-2 xl:grid-cols-3">
                      {item.children.map(([label, href, icon, text]) => (
                        <DropdownLink key={label} label={label} href={href} icon={icon} text={text} dark={dark} />
                      ))}
                    </div>
                    <div aria-hidden className="h-1 bg-brand" />
                    </div></div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={authLinks.login} className={`group/login relative inline-flex h-11 items-center gap-2 rounded-[10px] border px-5 text-[14px] font-semibold ${dark ? "border-white/15 bg-white/[.06] text-white" : "border-slate-200 bg-white text-slate-700"} shadow-[0_8px_18px_-14px_rgba(13,27,61,.4)] transition-[transform,border-color,color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-brand/40 ${dark ? "hover:bg-brand/15 hover:text-white" : "hover:bg-[#FFF5F7] hover:text-brandInk"} hover:shadow-[0_14px_26px_-14px_rgba(242,13,69,.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 active:translate-y-0`}>
            <LogIn aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover/login:translate-x-0.5" />
            Log in
          </a>
          <GlowBorder>
            <ButtonLink href={authLinks.register} size="sm" arrow className="w-full">
              Get started
            </ButtonLink>
          </GlowBorder>
        </div>

        <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 lg:hidden ${dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-slate-100"}`}
          onClick={() => setOpen(value => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls={menuId}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      {open && (
        <div id={menuId} data-lenis-prevent className={`max-h-[calc(100vh-5rem)] overflow-y-auto border-t shadow-[0_24px_40px_-24px_rgba(13,27,61,.25)] lg:hidden ${dark ? "rounded-b-2xl border-white/10 bg-[#0A0B10]" : "border-slate-200/70 bg-white"}`}>
          <nav aria-label="Mobile" className="container-x flex flex-col py-4">
            {navItems.map(item => {
              const active = isItemActive(item);

              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-3 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${active ? (dark ? "bg-brand/20 text-white" : "bg-brand/[.06] text-brandInk") : dark ? "text-white/80 hover:bg-white/[.06]" : "text-navy hover:bg-slate-50"}`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const groupOpen = Boolean(openGroups[item.label]);

              return (
                <div key={item.label} className="flex flex-col">
                  <div className={`flex items-center justify-between rounded-lg pr-1 transition-colors ${active ? "bg-brand/[.06]" : ""}`}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex-1 px-3 py-3 text-base font-medium ${active ? (dark ? "text-white" : "text-brandInk") : dark ? "text-white/80" : "text-navy"}`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className={`flex-1 px-3 py-3 text-base font-medium ${active ? (dark ? "text-white" : "text-brandInk") : dark ? "text-white/80" : "text-navy"}`}>{item.label}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.label)}
                      aria-expanded={groupOpen}
                      aria-label={`${groupOpen ? "Collapse" : "Expand"} ${item.label} menu`}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${dark ? "text-white hover:bg-white/10" : "text-navy hover:bg-slate-100"}`}
                    >
                      <ChevronDown aria-hidden size={18} className={`transition-transform duration-200 ${groupOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>

                  {groupOpen && (
                    <div className={`ml-3 flex flex-col border-l pl-3 ${dark ? "border-white/10" : "border-slate-200/70"}`}>
                      {item.children.map(([label, href, icon]) => {
                        const Tag = isExternal(href) ? "a" : Link;
                        return (
                          <Tag key={label} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${dark ? "text-white/65 hover:bg-white/[.06] hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-navy"}`}>
                            <NavIcon name={icon} size={34} />
                            {label}
                          </Tag>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mt-3 grid gap-2 border-t border-slate-200/70 pt-4 sm:grid-cols-2">
              <a href={authLinks.login} className={`group/login flex h-[52px] items-center justify-center gap-2 rounded-[10px] border font-semibold ${dark ? "border-white/15 bg-white/[.06] text-white" : "border-slate-200 bg-white text-slate-700"} shadow-[0_8px_18px_-14px_rgba(13,27,61,.4)] transition-[border-color,color,background-color] duration-300 hover:border-brand/40 ${dark ? "hover:bg-brand/15" : "hover:bg-[#FFF5F7] hover:text-brandInk"}`}>
                <LogIn aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover/login:translate-x-0.5" />
                Log in
              </a>
              <GlowBorder className="w-full">
                <ButtonLink href={authLinks.register} arrow className="w-full">
                  Get started
                </ButtonLink>
              </GlowBorder>
            </div>
          </nav>
        </div>
      )}
    </header>
    </>
  );
}
