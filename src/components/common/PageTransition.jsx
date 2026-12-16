"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { sora } from "@/styles/fonts";

// Going from one page to another: a black curtain of bars rises over the page, a bold wordmark flickers between outline and solid while the
// next page loads, then the bars drop away to show it. It starts the moment an internal link is clicked, waits for the new route, and always
// stays up long enough to be seen. Nothing changes for the back button, new tabs, downloads, hash links, other sites or visitors who ask for
// reduced motion: those navigate as usual.

const WORD = "ORMITECH";
const BARS = 6;
const MIN_COVER_MS = 1150; // shortest time the curtain stays closed (the wordmark needs a beat to read)
const MAX_COVER_MS = 7000; // never trap the visitor behind it if a page is slow
const ease = [0.76, 0, 0.24, 1];

function internalTarget(event, anchor) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return null;
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(href)) return null;
  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null; // same page: hash or query change only
  return url;
}

function Wordmark() {
  return (
    <div className={`${sora.className} relative select-none text-center font-semibold uppercase leading-none`} aria-hidden>
      <div className="flex origin-center scale-x-[1.18] justify-center text-[clamp(2.1rem,9.4vw,7.6rem)] tracking-[0.02em]">
        {WORD.split("").map((letter, i) => (
          <span key={i} className="relative inline-block">
            {/* Outline copy, always there. */}
            <span className="block text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,.85)" }}>{letter}</span>
            {/* Solid copy that wipes in and out per letter, out of step with its neighbours. */}
            <motion.span
              className="absolute inset-0 block text-white"
              style={{ color: i === 3 || i === 4 ? "#F20D45" : "#fff" }}
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)", "inset(0 0 0 100%)", "inset(0 100% 0 0)"] }}
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, delay: 0.12 * i, times: [0, 0.3, 0.55, 0.8, 1] }}
            >
              {letter}
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Hud({ target, progress }) {
  const small = "font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 sm:text-[11px]";
  return (
    <>
      <div className={`${small} absolute left-5 top-5 sm:left-8 sm:top-7`}>OrmiTech IT<br />Loading</div>
      <div className={`${small} absolute right-5 top-5 text-right sm:right-8 sm:top-7`}>{target}</div>
      <div className={`${small} absolute bottom-5 left-5 sm:bottom-7 sm:left-8`}>{String(progress).padStart(3, "0")}%</div>
      <div className="absolute inset-x-5 bottom-5 hidden h-px bg-white/15 sm:inset-x-auto sm:bottom-9 sm:right-8 sm:block sm:w-48">
        <motion.span className="absolute inset-y-0 left-0 block bg-[#F20D45]" style={{ width: `${progress}%` }} />
      </div>
    </>
  );
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal
  const [target, setTarget] = useState("");
  const [progress, setProgress] = useState(0);
  const coveredAt = useRef(0);
  const pending = useRef(null);
  const timers = useRef([]);
  const startPath = useRef(pathname);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  const open = useCallback(() => {
    pending.current = null;
    setProgress(100);
    setPhase("reveal");
    later(() => setPhase("idle"), 900);
  }, []);

  // Catch clicks on internal links before Next.js navigates, so the curtain can come down first.
  useEffect(() => {
    if (reduced) return undefined;
    const onClick = event => {
      if (phase !== "idle") return;
      const url = internalTarget(event, event.target instanceof Element ? event.target.closest("a") : null);
      if (!url) return;
      event.preventDefault();
      event.stopPropagation();
      startPath.current = window.location.pathname;
      pending.current = url.pathname;
      coveredAt.current = performance.now();
      setTarget(url.pathname === "/" ? "/home" : url.pathname);
      setProgress(0);
      setPhase("cover");
      // The bars take ~0.6s to close; navigate once the page is hidden behind them.
      later(() => router.push(url.pathname + url.search + url.hash), 620);
      later(() => { if (pending.current) open(); }, MAX_COVER_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [phase, reduced, router, open]);

  // A fake-but-honest progress count: it climbs while we wait and finishes when the new route is in.
  useEffect(() => {
    if (phase !== "cover") return undefined;
    const tick = setInterval(() => setProgress(p => (p < 92 ? p + Math.max(1, Math.round((92 - p) / 9)) : p)), 90);
    return () => clearInterval(tick);
  }, [phase]);

  // The new route arrived: open once the curtain has been closed long enough.
  useEffect(() => {
    if (phase !== "cover" || !pending.current || pathname === startPath.current) return;
    const waited = performance.now() - coveredAt.current;
    later(open, Math.max(0, MIN_COVER_MS - waited));
  }, [pathname, phase, open]);

  useEffect(() => clearTimers, []);

  if (reduced) return null;
  const closed = phase === "cover";
  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div key="transition" className="pointer-events-auto fixed inset-0 z-[100000]" role="status" aria-live="polite" aria-label="Loading the next page" exit={{ opacity: 1 }} transition={{ duration: 0 }}>
          <div className="absolute inset-0 flex">
            {Array.from({ length: BARS }).map((_, i) => (
              <motion.span
                key={i}
                className="h-full flex-1 bg-[#05060A]"
                style={{ originY: closed ? 1 : 0, marginRight: -0.5 }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: closed ? 1 : 0 }}
                transition={{ duration: 0.55, ease, delay: closed ? i * 0.045 : (BARS - 1 - i) * 0.05 }}
              />
            ))}
          </div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center overflow-hidden px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: closed ? 1 : 0 }}
            transition={{ duration: closed ? 0.3 : 0.25, delay: closed ? 0.4 : 0 }}
          >
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(242,13,69,.22),transparent_70%)]" />
            <div className="relative w-full">
              <Wordmark />
            </div>
            <Hud target={target} progress={progress} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
