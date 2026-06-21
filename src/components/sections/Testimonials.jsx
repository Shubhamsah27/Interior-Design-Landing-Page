"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Testimonials() {
  const containerRef = useRef(null);

  const testimonials = [
    {
      quote: "Aurum Spaces transformed our sea-facing penthouse into a private sanctuary. The restraint and choice of tactile stone surfaces is sheer poetry.",
      author: "Aditya & Priya Mehta",
      location: "Worli, Mumbai",
    },
    {
      quote: "Their process is rigorous. The 3D environments mapped exactly what we eventually walked into. Truly outstanding spatial layout execution.",
      author: "Vikram Singhania",
      location: "Alibaug Villa Owner",
    },
    {
      quote: "The monolithic sandblasted concrete work inside our office studio continues to draw stares. It has completely set a brand benchmark.",
      author: "Kabir Malhotra",
      location: "Media Studio Executive",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".testimonial-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      }
    );

    // Vanilla 3D tilt interaction for Testimonials cards
    const cards = document.querySelectorAll(".testimonial-card");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        const angleX = (yc - y) / 10;
        const angleY = (x - xc) / 10;
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.03, 1.03, 1.03)`;
        card.style.boxShadow = "0 20px 40px rgba(201,169,110,0.08)";
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        card.style.boxShadow = "none";
      });
    });
  }, []);

  return (
    <section
      ref={containerRef}
      id="testimonials"
      className="relative bg-void py-32 px-6 md:px-12 border-t border-border/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-label text-[10px] text-gold tracking-[0.3em] uppercase">
            11 — Client Voices
          </span>
          <div className="h-[1px] w-12 bg-gold/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="testimonial-card group relative flex flex-col justify-between p-8 bg-surface border border-border/20 border-t-gold/60 hover:border-gold/60 hover:border-t-gold rounded-sm aspect-[4/3] cursor-pointer transition-all duration-300 ease-out"
            >
              {/* Inner accent double border matching services */}
              <div className="absolute inset-1.5 border border-border/10 group-hover:border-gold/25 rounded-sm pointer-events-none transition-colors duration-300" />

              <p className="font-display text-lg md:text-xl italic text-champagne leading-relaxed mb-8 relative z-10">
                &ldquo;{test.quote}&rdquo;
              </p>

              <div className="flex flex-col relative z-10 mt-auto">
                <span className="font-label text-[10px] text-gold tracking-widest uppercase">
                  {test.author}
                </span>
                <span className="font-label text-[8px] text-mist tracking-widest mt-1 uppercase">
                  {test.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
