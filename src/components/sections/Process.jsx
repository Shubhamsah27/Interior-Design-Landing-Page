"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Process() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const panels = gsap.utils.toArray(".process-panel");
    if (panels.length === 0) return;

    // Pinned horizontal scroll using GSAP ScrollTrigger
    const scrollTween = gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${containerRef.current.offsetWidth}`,
      },
    });

    // Parallax effect on the cluster items
    panels.forEach((panel) => {
      const slowCards = panel.querySelectorAll(".parallax-slow");
      const fastCards = panel.querySelectorAll(".parallax-fast");

      gsap.to(slowCards, {
        x: -40,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "left right",
          end: "right left",
          scrub: true,
        }
      });

      gsap.to(fastCards, {
        x: 40,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "left right",
          end: "right left",
          scrub: true,
        }
      });
    });

    return () => {
      if (scrollTween) scrollTween.kill();
    };
  }, []);

  // PLACEHOLDER: stock imagery for Process section, replace with real Aurum Spaces project photography before launch
  const steps = [
    {
      num: "01",
      name: "Listen",
      desc: "Deep alignment on your spatial routines, texture preferences, and lighting needs. Every space begins with active listening.",
      images: [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=300",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=300"
      ]
    },
    {
      num: "02",
      name: "Envision",
      desc: "Architectural layouts and photorealistic 3D environments map lighting levels and materials precisely before construct.",
      images: [
        "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=300",
        "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=300"
      ]
    },
    {
      num: "03",
      name: "Craft",
      desc: "Deploying raw luxury materials, supervising master stonemasons, carpenters, and finishing layouts to millimeter tolerances.",
      images: [
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&q=80&w=300",
        "https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&q=80&w=300"
      ]
    },
    {
      num: "04",
      name: "Inhabit",
      desc: "Handover of a fully articulated interior experience. The space settles into a dialogue with the natural daylight patterns.",
      images: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=300",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=300"
      ]
    },
  ];

  return (
    <div ref={sectionRef} className="relative bg-void overflow-hidden">
      {/* Scroll progress path mapping */}
      <div
        ref={containerRef}
        className="flex w-[400vw] h-screen items-center"
      >
        {steps.map((step) => (
          <section
            key={step.num}
            className="process-panel w-screen h-screen flex items-center justify-between px-6 md:px-24 bg-void select-none relative overflow-hidden"
          >
            {/* Ambient Background Accent Armchair Outline */}
            <div className="absolute right-[10%] top-[20%] w-72 h-72 border border-border/20 rounded-lg opacity-5 pointer-events-none hidden lg:block" />

            <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
              <div className="max-w-xl">
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-label text-[10px] text-gold tracking-[0.3em]">
                    08 — Process · Journey
                  </span>
                  <div className="h-[1px] w-12 bg-gold/50" />
                </div>

                <div className="flex flex-col md:flex-row items-baseline gap-8 md:gap-12">
                  <span className="font-display text-8xl md:text-9xl text-border font-light select-none leading-none">
                    {step.num}
                  </span>

                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-4xl md:text-6xl text-champagne leading-none">
                      {step.name}
                    </h3>
                    <p className="font-body text-body text-sm md:text-base leading-relaxed text-mist max-w-lg mt-2">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Moodboard image cluster */}
              <div className="relative w-full max-w-md lg:max-w-lg aspect-square flex items-center justify-center">
                {/* Image 1: Main background card */}
                <div className="absolute w-3/5 aspect-[4/5] border border-gold/40 rounded-sm overflow-hidden shadow-2xl parallax-slow z-10 translate-x-[-15%] translate-y-[-10%]">
                  <div className="absolute inset-0 bg-gold/15 mix-blend-color-dodge z-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-void/30 mix-blend-multiply z-10 pointer-events-none" />
                  <img
                    src={step.images[0]}
                    alt={`${step.name} Moodboard 1`}
                    className="w-full h-full object-cover filter desaturate-70 sepia-20"
                  />
                </div>

                {/* Image 2: Secondary offset card */}
                <div className="absolute w-2/5 aspect-square border border-gold/40 rounded-sm overflow-hidden shadow-2xl parallax-fast z-20 translate-x-[45%] translate-y-[25%]">
                  <div className="absolute inset-0 bg-gold/15 mix-blend-color-dodge z-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-void/30 mix-blend-multiply z-10 pointer-events-none" />
                  <img
                    src={step.images[1]}
                    alt={`${step.name} Moodboard 2`}
                    className="w-full h-full object-cover filter desaturate-70 sepia-20"
                  />
                </div>

                {/* Image 3: Small detail card */}
                <div className="absolute w-[35%] aspect-[3/4] border border-gold/40 rounded-sm overflow-hidden shadow-2xl parallax-slow z-30 translate-x-[15%] translate-y-[-40%]">
                  <div className="absolute inset-0 bg-gold/15 mix-blend-color-dodge z-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-void/30 mix-blend-multiply z-10 pointer-events-none" />
                  <img
                    src={step.images[2]}
                    alt={`${step.name} Moodboard 3`}
                    className="w-full h-full object-cover filter desaturate-70 sepia-20"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
