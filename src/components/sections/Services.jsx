"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Services() {
  const containerRef = useRef(null);

  const services = [
    {
      num: "01",
      name: "Space Planning",
      desc: "Detailed spatial optimization aligning architecture flow, physical volumes, and ergonomic layouts into balanced configurations.",
    },
    {
      num: "02",
      name: "Interior Architecture",
      desc: "Structural and spatial designs detailing structural walling, flooring patterns, internal pathways, and envelope aesthetics.",
    },
    {
      num: "03",
      name: "Furniture & Object Design",
      desc: "Custom bespoke furniture systems, structural joinery, custom stone countertops, and curated premium product design details.",
    },
    {
      num: "04",
      name: "Lighting Design",
      desc: "Precision ambient, task, and accent lighting layouts tying color temperatures, brightness values, and hidden fixture lines together.",
    },
    {
      num: "05",
      name: "Art Curation",
      desc: "Sourcing, mapping, and placing premium artwork, canvas panels, and sculptures matching the obsidian dark design aesthetic.",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Number ticker anim trigger on enter
    gsap.fromTo(
      ".service-card",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#services",
          start: "top 70%",
        },
      }
    );

    // Vanilla 3D tilt interaction for service cards
    const cards = document.querySelectorAll(".service-card");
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
    <section id="services" className="relative min-h-screen bg-void py-32 px-6 md:px-12 border-t border-border/30">
      {/* Ambient background accent decoration */}
      <div className="absolute left-[8%] top-[15%] w-48 h-48 border border-border/20 rounded-full opacity-10 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16" ref={containerRef}>
        {/* Header Block */}
        <div className="flex flex-col items-start gap-4 max-w-2xl">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">07 — Services</span>
          <h2 className="font-display text-4xl md:text-5xl text-champagne leading-tight font-light">
            Crafting the invisible boundaries.
          </h2>
          <p className="font-body text-mist text-sm leading-relaxed max-w-lg mt-2">
            We operate with absolute restraint, ensuring each surface, pattern, and shadow serves a specific design intent.
          </p>
        </div>

        {/* 3D Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
          {services.map((service) => (
            <div
              key={service.num}
              className="service-card relative flex flex-col justify-between p-8 bg-surface border border-border/40 hover:border-gold/60 rounded-sm aspect-[4/3] cursor-pointer transition-all duration-300 ease-out"
            >
              {/* Inner accent double border matching screenshot */}
              <div className="absolute inset-1.5 border border-border/10 group-hover:border-gold/25 rounded-sm pointer-events-none" />

              <div className="flex flex-col gap-4 relative z-10">
                <span className="font-label text-xs text-gold/40 tracking-widest leading-none">
                  SERVICE {service.num}
                </span>
                <h3 className="font-display text-2xl text-champagne leading-tight mt-2">
                  {service.name}
                </h3>
                <p className="font-body text-mist text-xs md:text-sm leading-relaxed mt-1">
                  {service.desc}
                </p>
              </div>

              <div className="w-full flex justify-end mt-6 relative z-10">
                <span className="font-label text-[9px] text-gold/60 hover:text-gold tracking-[0.2em] uppercase transition-colors">
                  OVERVIEW &gt;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
