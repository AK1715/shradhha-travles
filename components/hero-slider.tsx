"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Put your photos in /public/slides and change the paths below (3 to 4 images work best).
const SLIDES = [
  { src: "/slides/slide-1.svg", alt: "Maruti Suzuki Ertiga Tour M", caption: "Maruti Suzuki Ertiga Tour M" },
  { src: "/slides/slide-2.svg", alt: "Highway trips across India", caption: "Highway trips across India" },
  { src: "/slides/slide-3.svg", alt: "Family and group tours", caption: "Family and group tours" },
  { src: "/slides/slide-4.svg", alt: "All India Permit", caption: "All India Permit" },
];
const INTERVAL_MS = 4000;

export function HeroSlider() {
  const n = SLIDES.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setIndex((p) => (p + 1) % n), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduced, n]);

  return (
    <section
      aria-roledescription="carousel" aria-label="Our car and trips"
      className="relative mx-auto w-full max-w-md overflow-hidden rounded-lg border-4 border-saffron md:max-w-none"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <div className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
          {SLIDES.map((s, k) => (
            <div key={s.src} className="relative h-full w-full shrink-0" role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`} aria-hidden={k !== index}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} className="h-full w-full object-cover" loading={k === 0 ? "eager" : "lazy"} />
              <p className="absolute inset-x-0 bottom-0 bg-ink/80 px-4 pb-10 pt-3 text-sm font-semibold text-white">{s.caption}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="absolute right-3 top-3 rotate-[-6deg] border-2 border-double border-saffron bg-ink px-3 py-1 font-display text-sm font-extrabold text-saffron">ALL INDIA PERMIT</p>

      <button type="button" aria-label="Previous slide" onClick={() => setIndex((index - 1 + n) % n)}
        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => setIndex((index + 1) % n)}
        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
        {SLIDES.map((s, k) => (
          <button key={s.src} type="button" aria-label={`Show slide ${k + 1}`} aria-current={k === index} onClick={() => setIndex(k)}
            className={cn("h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", k === index ? "w-8 bg-saffron" : "w-2.5 bg-white/80")} />
        ))}
      </div>
    </section>
  );
}
