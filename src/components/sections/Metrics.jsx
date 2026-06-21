"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Metrics() {
  const containerRef = useRef(null);
  const [counts, setCounts] = useState({ projects: 0, years: 0, cr: 0, awards: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const targets = { projects: 42, years: 9, cr: 850, awards: 18 };

    // Scroll triggered increment count-up simulation
    const scrollTrigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 80%",
      onEnter: () => {
        let startTime = null;
        const duration = 2000; // 2 seconds

        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);

          // Easing easeOutQuad
          const easeProgress = progress * (2 - progress);

          setCounts({
            projects: Math.floor(easeProgress * targets.projects),
            years: Math.floor(easeProgress * targets.years),
            cr: Math.floor(easeProgress * targets.cr),
            awards: Math.floor(easeProgress * targets.awards),
          });

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      },
    });

    return () => {
      if (scrollTrigger) scrollTrigger.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="metrics"
      className="relative bg-void py-32 px-6 md:px-12 border-t border-border/30"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="flex flex-col items-start gap-4">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">10 — Authority</span>
          <h2 className="font-display text-4xl text-champagne leading-none font-light">
            In Numbers.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full md:w-3/4">
          <div className="flex flex-col">
            <span className="font-display text-5xl md:text-6xl text-gold leading-none font-light mb-2">
              {counts.projects}+
            </span>
            <span className="font-label text-[10px] text-mist tracking-widest">
              Projects Complete
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-5xl md:text-6xl text-gold leading-none font-light mb-2">
              {counts.years} Yrs
            </span>
            <span className="font-label text-[10px] text-mist tracking-widest">
              Design Experience
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-5xl md:text-6xl text-gold leading-none font-light mb-2">
              ₹{counts.cr}Cr
            </span>
            <span className="font-label text-[10px] text-mist tracking-widest">
              Spaces Designed
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display text-5xl md:text-6xl text-gold leading-none font-light mb-2">
              {counts.awards}
            </span>
            <span className="font-label text-[10px] text-mist tracking-widest">
              Studio Awards
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
