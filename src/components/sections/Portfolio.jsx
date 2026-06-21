"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { X } from "lucide-react";

export default function Portfolio() {
  const containerRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const [flipState, setFlipState] = useState(false);

  const [isMuted, setIsMuted] = useState(true);
  const [useFallback, setUseFallback] = useState(false);
  const videoRef = useRef(null);

  const projects = [
    {
      id: "01",
      title: "Verdant Villa",
      category: "Residential Villa",
      year: "2025",
      desc: "A sprawling glass and basalt villa perched on the slopes of Alibaug, integrating internal court gardens.",
      image: "/videos/tour_poster.jpg",
      video: "/videos/tour_compressed.mp4",
      poster: "/videos/tour_poster.jpg"
    },
    {
      id: "02",
      title: "The Obsidian Study",
      category: "Private Executive Study",
      year: "2026",
      desc: "A highly-focused executive study featuring textured dark wall acoustics, a minimalist floating glass desk, and warm ambient light sculpture.",
      image: "/videos/poster_project2.jpg",
      video: "/videos/tour_project2.mp4",
      poster: "/videos/poster_project2.jpg"
    },
    {
      id: "03",
      title: "Rococo Master Suite",
      category: "Luxury Neoclassical Bedroom",
      year: "2024",
      desc: "An opulent master bedroom suite balancing classical rococo gilding, white marble surfaces, custom baroque furniture, and warm cove lighting.",
      image: "/videos/poster_project3.jpg",
      video: "/videos/tour_project3.mp4",
      poster: "/videos/poster_project3.jpg"
    },
    {
      id: "04",
      title: "The Prussian Library",
      category: "Private Reading Library",
      year: "2025",
      desc: "A vibrant home library set against deep Prussian blue walls, containing bespoke oak cabinetry, custom floor lamps, and a curated collection of contemporary art.",
      image: "/images/pexels-pixabay-271816.jpg",
    },
    {
      id: "05",
      title: "The Amber Lounge",
      category: "Residential Lounge",
      year: "2026",
      desc: "A warm and textural living space defined by rich walnut ceilings, custom linen seating, and double-layered ambient illumination.",
      image: "/images/pexels-pixabay-276724.jpg",
    },
    {
      id: "06",
      title: "The Monochromatic Hub",
      category: "Corporate Workspace",
      year: "2025",
      desc: "A modular, high-density open-plan workspace executing a strict grayscale palette, functional acoustic partitions, and integrated workstation systems.",
      image: "/images/pexels-pixabay-267507.jpg",
    },
  ];

  useEffect(() => {
    // 1. Vanilla Tilt Mock integration
    const cards = document.querySelectorAll(".portfolio-card");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        const angleX = (yc - y) / 12;
        const angleY = (x - xc) / 12;
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.03, 1.03, 1.03)`;
        card.style.boxShadow = "0 20px 45px rgba(201,169,110,0.08)";
        card.style.zIndex = "10";
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        card.style.boxShadow = "none";
        card.style.zIndex = "1";
      });
    });

    // Detect mobile or prefers-reduced-motion
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const checkFallback = () => {
      setUseFallback(mobileQuery.matches || motionQuery.matches);
    };
    checkFallback();
    mobileQuery.addEventListener("change", checkFallback);
    motionQuery.addEventListener("change", checkFallback);
    return () => {
      mobileQuery.removeEventListener("change", checkFallback);
      motionQuery.removeEventListener("change", checkFallback);
    };
  }, []);

  const handleProjectClick = (proj, e) => {
    setActiveProject(proj);
    setFlipState(true);
    setIsMuted(true);
    document.body.style.overflow = "hidden";

    // Play Zoom-In Portal Transition (FLIP sequence mockup)
    gsap.fromTo(
      ".portal-content",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.4 }
    );
  };

  const closePortal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setFlipState(false);
    setActiveProject(null);
    document.body.style.overflow = "unset";
  };

  useEffect(() => {
    if (activeProject && activeProject.video && videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay block or playback error: ", err);
      });
    }
  }, [activeProject, useFallback]);

  return (
    <section
      ref={containerRef}
      id="portfolio"
      className="relative min-h-screen bg-void py-32 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">06 — Portfolio</span>
          <div className="h-[1px] w-12 bg-gold/50" />
        </div>

        {/* Portfolio Stack Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="portfolio-card group relative flex flex-col p-4 bg-surface/30 border border-border/25 hover:border-gold/50 rounded-sm cursor-pointer transition-all duration-300 ease-out"
              onClick={(e) => handleProjectClick(proj, e)}
            >
              {/* Inner accent double border matching services/testimonials */}
              <div className="absolute inset-1.5 border border-border/10 group-hover:border-gold/20 rounded-sm pointer-events-none transition-colors duration-300" />

              <div className="relative overflow-hidden mb-6 aspect-[4/5] bg-surface rounded-sm">
                <div
                  className="project-card-image w-full h-full bg-cover bg-center transition-all duration-500 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${proj.image})` }}
                />
                <div className="absolute inset-0 bg-void/25 group-hover:bg-void/0 transition-colors pointer-events-none" />
                
                {/* Floating View Project Label */}
                <div className="absolute bottom-6 left-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-label text-[9px] tracking-widest text-gold bg-void/80 px-4 py-2 border border-gold/40">
                  VIEW PROJECT
                </div>
              </div>

              <div className="flex items-baseline justify-between mt-2 px-2 relative z-10">
                <span className="font-display text-2xl text-champagne group-hover:text-gold transition-colors">
                  {proj.title}
                </span>
                <span className="font-label text-[9px] text-mist tracking-widest">
                  {proj.year}
                </span>
              </div>
              <span className="font-label text-[10px] text-mist tracking-widest mt-1 px-2 mb-2 relative z-10">
                {proj.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Zoom-In Portal Detail Overlay */}
      {flipState && activeProject && (
        <div className="fixed inset-0 z-[200] flex flex-col md:flex-row bg-void/98 backdrop-blur-xl animate-fade-in">
          {/* Zoomed Image Left / Fullscreen Media */}
          <div className="w-full md:w-1/2 h-[50vh] md:h-full relative border-r border-border bg-black overflow-hidden flex items-center justify-center">
            {activeProject.video && !useFallback ? (
              <>
                <video
                  ref={videoRef}
                  src={activeProject.video}
                  poster={activeProject.poster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-6 right-6 z-[10] px-4 py-2 bg-void/80 backdrop-blur-md border border-gold/40 rounded-full text-gold font-label text-[9px] tracking-widest hover:bg-gold hover:text-void transition-all duration-300"
                >
                  {isMuted ? "UNMUTE" : "MUTE"}
                </button>
              </>
            ) : (
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${activeProject.image})` }}
              />
            )}
          </div>

          {/* Details Right */}
          <div className="w-full md:w-1/2 h-[50vh] md:h-full flex flex-col justify-center p-8 md:p-24 relative overflow-y-auto">
            <button
              onClick={closePortal}
              className="absolute top-8 right-8 text-gold hover:text-gold-light focus:outline-none"
            >
              <X size={24} />
            </button>

            <div className="portal-content flex flex-col gap-6">
              <span className="font-label text-[10px] text-gold tracking-widest">
                PROJECT {activeProject.id}
              </span>
              <h2 className="font-display text-4xl md:text-6xl text-champagne leading-none">
                {activeProject.title}
              </h2>
              <span className="font-label text-[11px] text-mist tracking-wider">
                {activeProject.category} · {activeProject.year}
              </span>
              <p className="font-body text-body text-sm md:text-base leading-relaxed max-w-lg mt-4">
                {activeProject.desc}
              </p>

              <button className="mt-8 self-start font-label text-[10px] tracking-[0.25em] text-void bg-gold hover:bg-gold-light px-8 py-4 rounded-sm transition-colors">
                Enquire About Design
              </button>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
