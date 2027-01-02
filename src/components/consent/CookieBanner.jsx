"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { interTight } from "@/styles/fonts";

const RED = "#e10032";

// Accept All and Reject All share one class so neither is easier to see or reach than the other.
const equalButton =
  "inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-xl border px-4 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]";
const solidButton = `${equalButton} border-[#e10032] bg-[#e10032] text-white hover:bg-[#c4002c]`;
const outlineButton = `${equalButton} border-[#fff] bg-[#fff] text-[#0A0A0C] hover:bg-[#e4e4e7]`;
const linkButton =
  "inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[14px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Switch({ id, checked, onChange, disabled, label, describedBy }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C] ${
        checked ? "border-[#e10032] bg-[#e10032]" : "border-white/30 bg-white/10"
      } ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
    >
      <span aria-hidden className={`absolute top-0.5 h-5 w-5 rounded-full bg-[#fff] transition-all ${checked ? "left-[24px]" : "left-0.5"}`} />
    </button>
  );
}

function Category({ title, badge, children, control }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-white">
            {title}
            {badge && <span className="rounded-full border border-white/20 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-zinc-300">{badge}</span>}
          </h3>
          <div className="mt-2 space-y-2 text-[13.5px] leading-6 text-zinc-300">{children}</div>
        </div>
        {control}
      </div>
    </div>
  );
}

function SettingsDialog() {
  const { record, analytics, save, acceptAll, rejectAll, closeSettings } = useConsent();
  const [analyticsChoice, setAnalyticsChoice] = useState(analytics);
  const dialogRef = useRef(null);
  const titleId = useId();
  const analyticsId = useId();
  const analyticsDesc = useId();

  useEffect(() => {
    const previous = document.activeElement;
    const node = dialogRef.current;
    node?.querySelector(FOCUSABLE)?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = event => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSettings(); // closing is not consent: nothing is saved
        return;
      }
      if (event.key !== "Tab" || !node) return;
      const items = [...node.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [closeSettings]);

  return (
    <div className="fixed inset-0 z-[2147483000] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6" onMouseDown={event => event.target === event.currentTarget && closeSettings()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`${interTight.className} flex max-h-[92dvh] w-full max-w-[620px] flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#0A0A0C] text-white shadow-[0_40px_120px_-30px_rgba(0,0,0,.9)] sm:rounded-3xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <h2 id={titleId} className="text-[18px] font-semibold tracking-[-.01em]">Cookie settings</h2>
            <p className="mt-1 text-[13.5px] leading-6 text-zinc-300">
              Choose which optional cookies and storage OrmiTech may use on this website. You can change this at any time from &ldquo;Cookie Settings&rdquo; in the footer.
            </p>
          </div>
          <button
            type="button"
            onClick={closeSettings}
            aria-label="Close without saving"
            className="-mr-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto px-5 py-5 sm:px-7">
          <Category title="Strictly necessary" badge="Always on">
            <p>These keep the website working and remember your choices. They cannot be switched off.</p>
            <ul className="list-disc space-y-1 pl-5 text-zinc-400">
              <li>Your cookie choice, saved in your browser (<code className="text-zinc-300">ormitech_cookie_consent</code>).</li>
              <li>Remembering that you closed a site announcement for the current visit.</li>
              <li>If you start a chat with us, the chat window keeps your conversation in your browser so you can continue it.</li>
            </ul>
          </Category>

          <Category
            title="Analytics"
            control={<Switch id={analyticsId} checked={analyticsChoice} onChange={setAnalyticsChoice} label="Analytics cookies" describedBy={analyticsDesc} />}
          >
            <p id={analyticsDesc}>
              Helps us understand which pages are used so we can improve the website. Off by default; nothing is loaded until you turn it on.
            </p>
            <ul className="list-disc space-y-1 pl-5 text-zinc-400">
              <li>Google Analytics 4 (Google): page views, with cookies <code className="text-zinc-300">_ga</code> and <code className="text-zinc-300">_ga_*</code>.</li>
              <li>The OrmiTech chat window&rsquo;s visitor statistics: which pages are opened and for how long, using a random ID kept in your browser. Applies from your next page load after you allow it.</li>
            </ul>
          </Category>

          <p className="px-1 text-[13px] leading-6 text-zinc-400">
            We do not use marketing or advertising cookies. See the <Link href="/privacy#cookies" className="font-semibold text-white underline underline-offset-4" onClick={closeSettings}>Privacy Policy</Link> for details.
          </p>
          {record && <p className="px-1 text-[12px] text-zinc-500">Last saved {new Date(record.ts).toLocaleString()}</p>}
        </div>

        <div className="flex flex-col gap-2.5 border-t border-white/10 bg-[#0A0A0C] px-5 py-4 sm:flex-row sm:px-7">
          <button type="button" className={outlineButton} onClick={rejectAll}>Reject All</button>
          <button type="button" className={solidButton} onClick={acceptAll}>Accept All</button>
          <button type="button" className={`${equalButton} border-white/40 bg-transparent text-white hover:bg-white/10`} onClick={() => save({ analytics: analyticsChoice })}>Save Preferences</button>
        </div>
        <div className="border-t border-white/10 px-5 py-2 text-center sm:px-7">
          <button type="button" className={linkButton} onClick={closeSettings}>Go back without accepting optional cookies</button>
        </div>
      </div>
    </div>
  );
}

export default function CookieBanner() {
  const { status, panelOpen, acceptAll, rejectAll, openSettings } = useConsent();
  // Nothing renders until the browser has read the stored choice, so a returning visitor never sees a flash of the banner.
  const showBanner = status === "none" && !panelOpen;

  return (
    <>
      {showBanner && (
        <section
          aria-label="Cookie consent"
          className={`${interTight.className} fixed inset-x-3 bottom-3 z-[2147482000] mx-auto max-w-[440px] overflow-hidden rounded-2xl border border-white/[.12] bg-[#0E0F14]/95 text-white shadow-[0_32px_80px_-24px_rgba(0,0,0,.9),0_0_0_1px_rgba(225,0,50,.08)] backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:mx-0`}
        >
          <span aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${RED}, transparent)` }} />
          <span aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[radial-gradient(closest-side,rgba(225,0,50,.22),transparent)]" />
          <div className="relative p-5">
            <div className="flex items-center gap-3">
              <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e10032]/30 bg-[#e10032]/10 text-[#FF5C7A]">
                <Cookie className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <h2 className="text-[16.5px] font-semibold tracking-[-.01em]">We value your privacy</h2>
            </div>
            <p className="mt-3 text-[13px] leading-[1.65] text-zinc-300">
              We use essential storage to run this website. With your permission we also use analytics (Google Analytics) to see how it is used. We do not use advertising cookies.
              Read our <Link href="/privacy#cookies" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Privacy Policy</Link>.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" className={solidButton} onClick={acceptAll}>Accept All</button>
              <button type="button" className={outlineButton} onClick={rejectAll}>Reject All</button>
              <button type="button" className={`${equalButton} col-span-2 border-white/15 bg-white/[.04] text-white hover:border-white/30 hover:bg-white/10`} onClick={openSettings}>More Choices</button>
            </div>
          </div>
        </section>
      )}
      {panelOpen && <SettingsDialog />}
    </>
  );
}
