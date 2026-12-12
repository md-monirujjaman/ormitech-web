"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ease } from "@/components/ui/Reveal";
import { formatCount, nextTarget } from "@/lib/countUp.mjs";
import { EXTRA_CITIES, LINK_LIFE_MS, MAX_ACTIVE, nextDelay, pickCity, remember } from "@/lib/mapLinks.mjs";
import { interTight } from "@/styles/fonts";
import { Pill } from "./kit";

// The map is a 1360 x 450 picture; the cities, the lines between them and the pulses are drawn on top of it in the same coordinates, so they
// stay on their pins at any width.
const MAP_W = 1360;
const MAP_H = 450;
const cities = {
  newYork: { x: 362, y: 155 },
  london: { x: 638, y: 110 },
  dubai: { x: 814, y: 195 },
  dhaka: { x: 968, y: 195 },
  singapore: { x: 1043, y: 265 },
  sydney: { x: 1204, y: 367 }
};

// Every line ends at Dhaka or at a neighbour, so the whole thing reads as one connected network.
const links = [
  ["newYork", "london"],
  ["london", "dubai"],
  ["dubai", "dhaka"],
  ["dhaka", "singapore"],
  ["singapore", "sydney"],
  ["newYork", "dhaka"],
  ["london", "dhaka"],
  ["sydney", "dhaka"]
];

const curve = (a, b) => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.22;
  return `M${a.x} ${a.y} Q${mx} ${my - lift} ${b.x} ${b.y}`;
};
const arc = (from, to) => curve(cities[from], cities[to]);

// How often the counter asks the API for the real number while it is on screen. The server refreshes its copy about every 15 s.
const POLL_MS = 20_000;
// One gentle curve for everything that moves on the map.
const glide = [0.45, 0, 0.2, 1];

/**
 * The number as a row of rolling wheels, like an odometer. Each digit spins from 0 to its place the first time the counter is seen (the
 * wheels on the right spin more and stop last), and when the real count grows later the wheels that change roll on to the new digit.
 */
function RollingNumber({ value, run, instant }) {
  const text = formatCount(value);
  const chars = text.split("");
  return (
    <span aria-hidden className="inline-flex items-center tabular-nums">
      {chars.map((ch, i) => {
        const fromRight = chars.length - 1 - i;
        if (!/\d/.test(ch)) return <span key={`c${fromRight}`} className="px-[.04em] text-white/60">{ch}</span>;
        const digit = Number(ch);
        const spins = Math.min(fromRight, 3) + 1;
        const stack = Array.from({ length: (spins + 1) * 10 }, (_, n) => n % 10);
        const offset = run ? spins * 10 + digit : 0;
        const duration = instant ? 0 : 1.4 + Math.min(fromRight, 5) * 0.22;
        return (
          <span key={`d${fromRight}`} className="relative inline-block h-[1em] overflow-hidden leading-none [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)]">
            <span className="block transition-transform ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateY(-${offset}em)`, transitionDuration: `${duration}s` }}>
              {stack.map((n, k) => <span key={k} className="block h-[1em] leading-none">{n}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** The black counter: the digits roll up to the real number when it scrolls into view, then follow the real count as it grows. */
function ReachCounter({ initial }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const visible = useInView(ref, { margin: "0px 0px -10% 0px" });
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [target, setTarget] = useState(() => nextTarget(null, initial));

  // The real count, read again every little while, only while the counter is on screen. It never goes down.
  useEffect(() => {
    if (!visible) return undefined;
    let stopped = false;
    const controller = new AbortController();
    const read = async () => {
      try {
        const response = await fetch("/api/widget-reach", { signal: controller.signal, headers: { Accept: "application/json" } });
        if (!response.ok) return;
        const body = await response.json();
        if (!stopped) setTarget((current) => nextTarget(current, body?.people));
      } catch {
        // No answer this time: the number stays as it is.
      }
    };
    read();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") read();
    }, POLL_MS);
    return () => {
      stopped = true;
      controller.abort();
      clearInterval(timer);
    };
  }, [visible]);

  // No honest number (the API cannot give one): the counter is left out, never replaced by a made-up figure.
  if (target === null) return <div ref={ref} aria-hidden className="h-px" />;

  return (
    <div ref={ref} className="text-center">
      <p className="relative inline-block text-[56px] font-extrabold leading-none tracking-[-0.04em] text-white sm:text-[80px]" aria-label={`${formatCount(target)} people reached so far across every channel`}>
        <span aria-hidden className="pointer-events-none absolute -inset-x-8 -inset-y-4 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.35),transparent)] blur-2xl" />
        <RollingNumber value={target} run={seen} instant={!!reduce} />
      </p>
      <p className="mt-3 text-[13px] font-medium tracking-[.02em] text-white/50 sm:text-sm">People reached so far · across every channel</p>
    </div>
  );
}

/**
 * One extra city lighting up for a moment: the city appears, a line grows from it to its hub, a spark rides the tip of the line, the hub
 * gives a soft pulse when it arrives, and everything fades away.
 *
 * DECORATIVE ONLY. These cities are not real visitors or conversations and have nothing to do with the "People reached" counter: they
 * never read it, change it or stand for it. Do not connect them.
 */
function ExtraLink({ city }) {
  const hub = cities[city.hub];
  const path = curve(city, hub);
  const lineRef = useRef(null);
  const sparkRef = useRef(null);
  const life = LINK_LIFE_MS / 1000;
  const draw = { delay: 0.6, duration: 1.9, ease: glide };

  // The spark rides the tip of the growing line, on the same curve and timing; it moves by changing one attribute, with no React render.
  useEffect(() => {
    const line = lineRef.current;
    const spark = sparkRef.current;
    if (!line || !spark) return undefined;
    const length = line.getTotalLength();
    const controls = animate(0, 1, {
      ...draw,
      onUpdate: (t) => {
        const point = line.getPointAtLength(length * t);
        spark.setAttribute("transform", `translate(${point.x} ${point.y})`);
        spark.style.opacity = String(t < 0.1 ? t / 0.1 : t > 0.9 ? (1 - t) / 0.1 : 1);
      },
      onComplete: () => {
        spark.style.opacity = "0";
      }
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: life, times: [0, 0.06, 0.74, 1], ease: "linear" }}>
      <motion.path d={path} fill="none" stroke="#8B5CFF" strokeWidth="9" strokeLinecap="round" opacity=".12" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={draw} />
      <motion.path ref={lineRef} d={path} fill="none" stroke="#8B5CFF" strokeWidth="2" strokeLinecap="round" opacity=".85" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={draw} />
      <g ref={sparkRef} style={{ opacity: 0 }}>
        <circle r="9" fill="#F20D45" opacity=".22" />
        <circle r="3.4" fill="#fff" stroke="#F20D45" strokeWidth="1.5" />
      </g>
      <g transform={`translate(${city.x} ${city.y})`}>
        <motion.circle fill="none" stroke="#F20D45" strokeWidth="1.5" initial={{ r: 5, opacity: 0 }} animate={{ r: [5, 26], opacity: [0.5, 0] }} transition={{ duration: 2, delay: 0.15, ease: "easeOut" }} />
        <motion.circle fill="#F20D45" stroke="#fff" strokeWidth="1.6" initial={{ r: 0 }} animate={{ r: 4.6 }} transition={{ duration: 0.5, ease: "easeOut" }} />
      </g>
      <g transform={`translate(${hub.x} ${hub.y})`}>
        <motion.circle fill="none" stroke="#F20D45" strokeWidth="1.8" initial={{ r: 8, opacity: 0 }} animate={{ r: [8, 36], opacity: [0.6, 0] }} transition={{ duration: 1.8, delay: 0.6 + 1.9, ease: "easeOut" }} />
      </g>
    </motion.g>
  );
}

/** Every few seconds a different city lights up and links to a hub, never more than MAX_ACTIVE at a time. Decorative only, see ExtraLink. */
function ExtraLinks({ live }) {
  const [active, setActive] = useState([]);

  useEffect(() => {
    if (!live) {
      setActive([]);
      return undefined;
    }
    let current = [];
    let recent = [];
    let count = 0;
    let timer;
    const removers = new Set();
    const spawn = () => {
      if (document.visibilityState === "visible" && current.length < MAX_ACTIVE) {
        const city = pickCity(EXTRA_CITIES, current.map((item) => item.id), recent);
        if (city) {
          const key = `${city.id}-${count++}`;
          recent = remember(recent, city.id);
          current = [...current, { key, city }];
          setActive(current);
          const remove = setTimeout(() => {
            removers.delete(remove);
            current = current.filter((item) => item.key !== key);
            setActive(current);
          }, LINK_LIFE_MS);
          removers.add(remove);
        }
      }
      timer = setTimeout(spawn, nextDelay());
    };
    timer = setTimeout(spawn, 2200);
    return () => {
      clearTimeout(timer);
      removers.forEach(clearTimeout);
    };
  }, [live]);

  return active.map((item) => <ExtraLink key={item.key} city={item.city} />);
}

function Network({ live }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gc-arc" x1="0" x2="1">
          <stop offset="0" stopColor="#3B82FF" stopOpacity=".5" />
          <stop offset=".5" stopColor="#8B5CFF" stopOpacity=".95" />
          <stop offset="1" stopColor="#E040FB" stopOpacity=".85" />
        </linearGradient>
        <radialGradient id="gc-glow">
          <stop offset="0" stopColor="#F20D45" stopOpacity=".32" />
          <stop offset="1" stopColor="#F20D45" stopOpacity="0" />
        </radialGradient>
      </defs>
      {links.map(([from, to], index) => {
        const path = arc(from, to);
        const trip = 3.8 + (index % 4) * 0.6;
        const begin = `${2.4 + index * 0.35}s`;
        return (
          <g key={`${from}-${to}`}>
            <motion.path d={path} fill="none" stroke="#8B5CFF" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 0.1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.8, delay: 0.7 + index * 0.18, ease: glide }} />
            <motion.path
              d={path}
              fill="none"
              stroke="url(#gc-arc)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.8, delay: 0.7 + index * 0.18, ease: glide }}
            />
            {live && (
              <g>
                <circle r="9" fill="#F20D45" opacity=".2" />
                <circle r="3.4" fill="#fff" stroke="#F20D45" strokeWidth="1.5" />
                <animateMotion dur={`${trip}s`} begin={begin} repeatCount="indefinite" path={path} keyPoints={index % 2 ? "1;0" : "0;1"} keyTimes="0;1" calcMode="spline" keySplines=".45 0 .2 1" />
                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.14;.86;1" dur={`${trip}s`} begin={begin} repeatCount="indefinite" />
              </g>
            )}
          </g>
        );
      })}
      {Object.entries(cities).map(([name, point], index) => (
        <g key={name} transform={`translate(${point.x} ${point.y})`}>
          {live && (
            <>
              <motion.circle r="26" fill="url(#gc-glow)" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ duration: 3.6, delay: 1 + index * 0.5, repeat: Infinity, ease: "easeInOut" }} />
              <motion.circle r="8" fill="none" stroke="#F20D45" strokeWidth="1.6" initial={{ opacity: 0 }} animate={{ r: [8, 30], opacity: [0.5, 0] }} transition={{ duration: 3.2, delay: 1.2 + index * 0.45, repeat: Infinity, ease: "easeOut" }} />
            </>
          )}
        </g>
      ))}
      <ExtraLinks live={live} />
    </svg>
  );
}

/**
 * Home page: the world map with the places customers write from, the lines that connect them, and a counter of the people the website chat
 * has answered so far (real, from the API). Replaces the old "From connection to conversion" steps.
 */
export default function GlobalConnections({ initialReach = null }) {
  const reduce = useReducedMotion();
  const mapRef = useRef(null);
  // The map only moves while it is on screen (a little before and after), so it costs nothing the rest of the time.
  const inView = useInView(mapRef, { margin: "120px 0px 120px 0px" });
  const live = inView && !reduce;

  return (
    <MotionConfig reducedMotion="user">
      <section id="global-connections" aria-labelledby="home-global-title" className={`${interTight.className} relative overflow-hidden border-y border-white/10 bg-[#05060A] py-16 sm:py-20 lg:py-24`}>
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,13,69,.22),transparent)]" />
        <div className="container-x relative">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }} className="mx-auto max-w-4xl text-center">
            <Pill dark>Global customer connections</Pill>
            <h2 id="home-global-title" className="mt-6 text-[36px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white [text-wrap:balance] sm:text-[56px] lg:text-[64px]">
              Every conversation, connected.
              <span className="mt-1 block bg-gradient-to-r from-brand to-[#C1093A] bg-clip-text text-transparent">Every customer, closer.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-7 text-white/65 sm:text-[17px] sm:leading-8">
              Bring every channel your customers use into one shared inbox. Let AI handle routine questions and your team step in when it matters.
            </p>
          </motion.div>

          <div className="mt-10 hidden items-center justify-between text-[11px] font-semibold uppercase tracking-[.2em] text-white/50 md:flex">
            <span className="border-l-2 border-brand pl-3">One connected platform</span>
            <span className="border-l-2 border-brand pl-3">Always on, across time zones</span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.3, ease }}
            className="relative mx-auto mt-6 w-full max-w-[1180px] md:mt-3"
          >
            <div ref={mapRef} className="relative isolate" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
              <Image src="/images/world-connections-neon.png" alt="World map with customer conversations connecting New York, London, Dubai, Dhaka, Singapore and Sydney" width={MAP_W} height={MAP_H} priority={false} sizes="(min-width: 1280px) 1180px, 100vw" className="absolute inset-0 h-full w-full select-none object-contain" />
              {live && (
                // The same picture again, lit up and fading in and out over itself: the golden city lights twinkle. Left out on phones, where a full-picture blend is the costly part.
                <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: [0, 0.5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.6 }} className="pointer-events-none absolute inset-0 hidden mix-blend-screen sm:block" style={{ filter: "brightness(1.25) saturate(1.2)" }}>
                  <Image src="/images/world-connections-neon.png" alt="" width={MAP_W} height={MAP_H} sizes="1180px" className="h-full w-full object-contain" />
                </motion.div>
              )}
              <Network live={live} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, delay: 0.2, ease }} className="mt-8 sm:mt-10">
            <ReachCounter initial={initialReach} />
            <div className="mx-auto mt-8 flex max-w-3xl items-center gap-4 text-[10.5px] font-semibold uppercase tracking-[.2em] text-white/40 sm:text-xs">
              <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-brand/30" />
              <span className="text-center">Powering customer communication, around the clock</span>
              <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-brand/30" />
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
