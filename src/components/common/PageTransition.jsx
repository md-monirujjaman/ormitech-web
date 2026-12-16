"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { sora } from "@/styles/fonts";

// Going from one page to another: a black curtain of bars rises over the page, the word LOADING flickers between outline and solid while the
// next page loads, then the bars drop away to show it. It starts the moment an internal link is clicked, waits for the new route, and always
// stays up long enough to be seen. Nothing changes for the back button, new tabs, downloads, hash links, other sites or visitors who ask for
// reduced motion: those navigate as usual.

const WORD = "LOADING";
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

// A polygon made of two zig-zag edges (left and right, four points each) so the solid fill has sharp, faceted boundaries.
const YS = [0, 33, 66, 100];
const poly = (left, right) =>
  `polygon(${[...YS.map((y, i) => `${right[i]}% ${y}%`), ...[...YS].reverse().map((y, i) => `${left[3 - i]}% ${y}%`)].join(",")})`;
const EMPTY = [-35, -35, -35, -35];
const FULL = [135, 135, 135, 135];
// Layer A: fills the word left to right with a stepped edge, holds, then drains away left to right.
const FILL_A = [
  poly(EMPTY, EMPTY),
  poly(EMPTY, [72, 40, 88, 52]),
  poly(EMPTY, FULL),
  poly(EMPTY, FULL),
  poly([40, 18, 55, 30], FULL),
  poly([135, 108, 140, 112], FULL),
  poly(FULL, FULL),
];
const TIMES_A = [0, 0.28, 0.5, 0.58, 0.78, 0.95, 1];
// Layer B: a steep diagonal shard that cuts across the word twice per loop, so letters keep flipping between outline and solid.
const shard = p => poly([p + 22, p + 8, p - 6, p - 20], [p + 52, p + 38, p + 24, p + 10]);
const FILL_B = [shard(-70), shard(160)];

function Wordmark() {
  const letters = WORD.split("").map((letter, i) => <span key={i} className="inline-block">{letter}</span>);
  return (
    <div className={`${sora.className} relative select-none text-center font-semibold uppercase leading-none`} aria-hidden>
      <div className="flex origin-center scale-x-[1.2] justify-center">
        <div className="relative text-[clamp(2.4rem,10.5vw,8.6rem)] tracking-[0.04em]">
          {/* Outline copy, always there. */}
          <div className="flex text-transparent" style={{ WebkitTextStroke: "2px #fff" }}>{letters}</div>
          {/* Solid copies, cut by moving faceted shapes. */}
          <motion.div
            className="absolute inset-0 flex text-white"
            initial={{ clipPath: FILL_A[0] }}
            animate={{ clipPath: FILL_A }}
            transition={{ duration: 2.5, ease: "easeInOut", times: TIMES_A, repeat: Infinity }}
          >
            {letters}
          </motion.div>
          <motion.div
            className="absolute inset-0 flex text-white"
            initial={{ clipPath: FILL_B[0] }}
            animate={{ clipPath: FILL_B }}
            transition={{ duration: 1.25, ease: "linear", repeat: Infinity, repeatDelay: 0.15 }}
          >
            {letters}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal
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
      setPhase("cover");
      // The bars take ~0.6s to close; navigate once the page is hidden behind them.
      later(() => router.push(url.pathname + url.search + url.hash), 620);
      later(() => { if (pending.current) open(); }, MAX_COVER_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [phase, reduced, router, open]);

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
        <motion.div key="transition" className="pointer-events-auto fixed inset-0 z-[2147483600]" role="status" aria-live="polite" aria-label="Loading the next page" exit={{ opacity: 1 }} transition={{ duration: 0 }}>
          <div className="absolute inset-0 flex">
            {Array.from({ length: BARS }).map((_, i) => (
              <motion.span
                key={i}
                className="h-full flex-1 bg-black"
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
            <div className="relative w-full">
              <Wordmark />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
