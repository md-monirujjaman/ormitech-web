"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenisInstance = null;
let scrollLocked = false;

// Freezes or releases scrolling for the whole page (the intro video holds it while it plays). Lenis has its own wheel handling, so it is stopped too;
// a lock asked for before Lenis exists is applied the moment it starts.
export function setScrollLocked(locked) {
  scrollLocked = locked;
  if (!lenisInstance) return;
  if (locked) lenisInstance.stop();
  else lenisInstance.start();
}

// Site-wide smooth scrolling with Lenis (lenis.dev). Native scroll position is kept, so framer-motion's
// useScroll, sticky elements and anchor links keep working. Reduced-motion and touch visitors keep native scrolling.
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    // Touch screens already scroll smoothly and natively; skip the extra per-frame loop there to save battery and CPU.
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    lenisInstance = lenis;
    if (scrollLocked) lenis.stop();
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // A new page changes the document height; let Lenis re-measure it.
  useEffect(() => {
    lenisInstance?.resize();
  }, [pathname]);

  return null;
}
