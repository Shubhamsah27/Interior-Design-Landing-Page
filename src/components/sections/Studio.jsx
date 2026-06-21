"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Studio() {
  const imageRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      imageRef.current,
      { scale: 1.1, filter: "grayscale(100%)" },
      {
        scale: 1,
        filter: "grayscale(20%)",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#studio",
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section id="studio" className="relative bg-void py-32 px-6 md:px-12 border-t border-border/30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        {/* Left column portrait */}
        <div className="w-full md:w-1/2 relative flex justify-center">
          <div className="relative w-80 aspect-[3/4] border border-gold/45 p-3 bg-surface rounded-sm">
            <div
              ref={imageRef}
              className="w-full h-full bg-cover bg-center grayscale transition-all duration-1000"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600')",
              }}
            />
            {/* Absolute offset gold border line */}
            <div className="absolute inset-[-12px] border border-gold/15 pointer-events-none rounded-sm -z-10" />
          </div>
        </div>

        {/* Right column text */}
        <div className="w-full md:w-1/2 flex flex-col items-start gap-4">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">
            12 — The Principal
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-champagne leading-tight font-light">
            Ananya Sen
          </h2>
          <span className="font-label text-[9px] text-mist tracking-widest mb-4">
            Founder & Principal Architect
          </span>

          <p className="font-body text-body text-sm md:text-base leading-relaxed text-mist">
            &ldquo;We don&rsquo;t believe in styling spaces. We design the geometry of containment. How a marble block interfaces with raw walnut, how shadow catches a linen screen at twilight—these details dictate the psychological weight of a residence.&rdquo;
          </p>

          <p className="font-body text-body text-sm leading-relaxed text-mist mt-4">
            Ananya has spent over a decade constructing high-end luxury residential villas and commercial studios in Mumbai, Milan, and London. Her work has been regularly featured in Architectural Digest and ELLE Decor.
          </p>
        </div>
      </div>
    </section>
  );
}
