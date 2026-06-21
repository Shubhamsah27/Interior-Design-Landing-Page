"use client";

import { useState, useEffect } from "react";

function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[1px] bg-border z-[100] pointer-events-none">
      <div className="h-full bg-gold transition-all duration-100 ease-out" style={{ width: `${scrollProgress}%` }} />
    </div>
  );
}
import Preloader from "../components/sections/Preloader";
import Nav from "../components/sections/Nav";
import Hero from "../components/sections/Hero";
import Manifesto from "../components/sections/Manifesto";
import Materialisation from "../components/sections/Materialisation";
import Portfolio from "../components/sections/Portfolio";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import Materials from "../components/sections/Materials";
import Metrics from "../components/sections/Metrics";
import Testimonials from "../components/sections/Testimonials";
import Studio from "../components/sections/Studio";
import Press from "../components/sections/Press";
import Contact from "../components/sections/Contact";
import CustomCursor from "../components/CustomCursor";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <div className="relative w-full min-h-screen bg-void text-body overflow-x-hidden">
          {/* Scroll progress indicator line */}
          <ScrollProgressBar />

          <Nav />
          
          <main className="w-full">
            <Hero />
            <Manifesto />
            <Materialisation />
            <Portfolio />
            <Services />
            <Process />
            <Materials />
            <Metrics />
            <Testimonials />
            <Studio />
            <Press />
            <Contact />
          </main>

          {/* Footer details */}
          <footer className="w-full bg-surface border-t border-border/40 py-12 px-6 text-center select-none">
            <span className="font-label text-[9px] text-mist tracking-widest">
              © {new Date().getFullYear()} AURUM SPACES. ALL RIGHTS RESERVED. · PRIVACY · TERMS
            </span>
          </footer>
        </div>
      )}

    </>
  );
}
