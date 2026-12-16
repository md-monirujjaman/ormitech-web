"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { setScrollLocked } from "@/components/common/SmoothScroll";
import { INTRO_ATTR, INTRO_SEEN_KEY, shouldShowIntro } from "@/lib/introVideo.mjs";

// The first-visit intro: a full-screen video that plays once per browser tab on the home page, then lifts away upwards to reveal the site.
//
// - It is added by JavaScript on top of a page that is already in the document, so search engines and crawlers read the real content; they
//   are also never shown the intro at all (see shouldShowIntro). Nothing here removes or hides content from the HTML that was served.
// - It shows again only in a new tab or window (sessionStorage), never on reload, and never to visitors who ask for reduced motion or data saving.
// - Scrolling is frozen while it plays (page and Lenis), and released when it has gone.
// - It can never trap a visitor: skip button, Escape, a start-up watchdog, a hard time limit, and a CSS fallback in globals.css.

const START_WATCHDOG_MS = 4000; // the video must start playing within this, or the intro is dropped (autoplay refused, slow network)
const HARD_LIMIT_MS = 9000; // the clip is 5s; whatever happens, the overlay is gone by now
const EXIT_EASE = [0.76, 0, 0.24, 1]; // the same curve as the page-transition curtain

function readSeen() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // A private window can refuse storage; the intro then plays again on the next load, which is harmless.
  }
}

export default function IntroVideo() {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const [controlsIn, setControlsIn] = useState(false);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const skipRef = useRef(null);
  const finished = useRef(false);
  const started = useRef(false);
  const timers = useRef([]);

  const releasePage = useCallback(() => {
    document.documentElement.removeAttribute(INTRO_ATTR);
  }, []);

  // Start the exit: the page behind is revealed straight away while the overlay lifts off it.
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    videoRef.current?.pause();
    releasePage();
    setOpen(false);
  }, [releasePage]);

  useEffect(() => {
    // Decide once. (React's development double-run of effects would otherwise see the flag the first run just set, and drop a running intro.)
    if (started.current) return undefined;
    started.current = true;
    const decided = shouldShowIntro({
      pathname: window.location.pathname,
      userAgent: navigator.userAgent,
      webdriver: navigator.webdriver,
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      saveData: Boolean(navigator.connection?.saveData),
      seen: readSeen()
    });
    if (!decided) {
      releasePage();
      return undefined;
    }
    markSeen();
    finished.current = false;
    document.documentElement.classList.add("intro-locked");
    setScrollLocked(true);
    window.scrollTo(0, 0);
    setOpen(true);
    timers.current.push(setTimeout(finish, HARD_LIMIT_MS));
    timers.current.push(setTimeout(() => setControlsIn(true), 500));
    // No cleanup on purpose: the layout never unmounts, and finish() clears these timers when the intro ends.
    return undefined;
  }, [finish, releasePage]);

  // Start the video. Browsers only autoplay a video that is muted and inline, so both are set before play() (React does not reliably render `muted`).
  useEffect(() => {
    if (!open) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;
    video.muted = true;
    video.defaultMuted = true;
    const watchdog = setTimeout(finish, START_WATCHDOG_MS);
    const onPlaying = () => clearTimeout(watchdog);
    video.addEventListener("playing", onPlaying, { once: true });
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(finish);
    skipRef.current?.focus({ preventScroll: true });

    let frame = 0;
    const tick = () => {
      if (barRef.current && video.duration > 0) barRef.current.style.transform = `scaleX(${Math.min(1, video.currentTime / video.duration)})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onKey = event => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(watchdog);
      cancelAnimationFrame(frame);
      video.removeEventListener("playing", onPlaying);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, finish]);

  // The overlay has left the screen: give scrolling back.
  const onExited = () => {
    document.documentElement.classList.remove("intro-locked");
    setScrollLocked(false);
    window.scrollTo(0, 0);
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <AnimatePresence onExitComplete={onExited}>
      {open && (
        <motion.div
          key="intro"
          role="dialog"
          aria-modal="true"
          aria-label="OrmiTech intro"
          className="fixed inset-0 z-[2147483500] touch-none select-none overflow-hidden bg-black"
          // The page behind is hidden by globals.css until the intro is released; the overlay itself must stay visible.
          style={{ visibility: "visible", willChange: "transform" }}
          initial={false}
          exit={{ y: "-100%", transition: { duration: 0.95, ease: EXIT_EASE } }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            src="/videos/intro.mp4"
            poster="/videos/intro-poster.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controls={false}
            onEnded={finish}
            onError={finish}
            aria-hidden="true"
          />

          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-end p-4 sm:p-6"
            style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: controlsIn ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              ref={skipRef}
              type="button"
              onClick={finish}
              className="pointer-events-auto rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Skip intro
            </button>
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-start p-4 pb-6 sm:p-6 sm:pb-8"
            style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: controlsIn ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/90 backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>
          </motion.div>

          {/* Progress: a thin brand-red line along the bottom edge. It is also the leading edge that lifts away at the end. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/10" aria-hidden="true">
            <div ref={barRef} className="h-full origin-left bg-brand shadow-[0_0_14px_rgba(242,13,69,.9)]" style={{ transform: "scaleX(0)" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
