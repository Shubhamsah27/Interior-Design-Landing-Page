"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Manifesto() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const textEl = textRef.current;
    if (!textEl) return;

    // Split manifesto into separate words wrapped in spans
    const words = textEl.textContent.trim().split(/\s+/);
    textEl.innerHTML = words
      .map(
        (word) =>
          `<span class="inline-block overflow-hidden mr-3 py-1">
            <span class="manifesto-word inline-block translate-y-[100%] opacity-0 transition-transform duration-500">${word}</span>
          </span>`
      )
      .join("");

    // Word-by-word clip-path scroll trigger reveal
    const trigger = gsap.to(textEl.querySelectorAll(".manifesto-word"), {
      translateY: "0%",
      opacity: 1,
      stagger: 0.05,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        end: "bottom 60%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      if (trigger) trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative min-h-screen flex flex-col justify-center bg-void text-champagne select-none py-32 px-6 overflow-hidden"
    >
      {/* Background ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(201,169,110,0.05)_0%,transparent_65%)] pointer-events-none" />

      {/* Floating 3D mock element (Parallax Layer) */}
      <div className="absolute right-[10%] bottom-[15%] w-64 h-64 border border-border/20 rounded-full flex items-center justify-center pointer-events-none opacity-20 hidden md:flex">
        <span className="font-label text-[8px] tracking-[0.4em] text-gold uppercase animate-[spin_20s_linear_infinite]">
          · Modernism · Luxury · Restraint · Craft
        </span>
      </div>

      <div className="max-w-5xl mx-auto z-10">
        <div className="flex items-center gap-4 mb-8">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">04 — Manifesto</span>
          <div className="h-[1px] w-12 bg-gold/50" />
        </div>

        <p
          ref={textRef}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-light leading-snug tracking-wide text-champagne max-w-4xl"
        >
          We do not decorate spaces. We give them a life to live. Each design is a private dialogue between shadow, volume, and raw luxury materials. Crafted for those who seek the extraordinary.
        </p>
      </div>
    </section>
  );
}
