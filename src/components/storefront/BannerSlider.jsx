"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

/** The pictures of the offers running now. Swipe or scroll; moves on by itself unless the visitor asks for less motion. */
export default function BannerSlider({ banners }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  const show = index => track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: "smooth" });

  useEffect(() => {
    if (banners.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setTimeout(() => show((current + 1) % banners.length), 5000);
    return () => window.clearTimeout(timer);
  }, [current, banners.length]);

  return (
    <section aria-label="Offers">
      <ul ref={track} onScroll={event => setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto rounded-3xl bg-neutral-100 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {banners.map((banner, index) => (
          <li key={banner.image} className="w-full shrink-0 snap-center">
            <img src={banner.image} alt={banner.title} loading={index === 0 ? "eager" : "lazy"} className="aspect-[16/9] w-full object-contain md:aspect-[5/2]" />
          </li>
        ))}
      </ul>
      {banners.length > 1 && (
        <div className="mt-3 flex justify-center gap-1.5">
          {banners.map((banner, index) => (
            <button key={banner.image} type="button" onClick={() => show(index)} aria-label={`Offer ${index + 1}`} aria-current={index === current} className={`h-2 rounded-full transition-all ${index === current ? "w-6 bg-neutral-900" : "w-2 bg-neutral-300"}`} />
          ))}
        </div>
      )}
    </section>
  );
}
