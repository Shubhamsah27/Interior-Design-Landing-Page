"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import gsap from "gsap";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        ".mobile-menu-link",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const navLinks = [
    { name: "Manifesto", href: "#manifesto" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "Materials", href: "#materials" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface/90 backdrop-blur-md border-b border-border py-4"
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col select-none">
            <span className="font-display text-xl tracking-[0.15em] text-gold uppercase leading-none">
              Aurum Spaces
            </span>
            <span className="font-label text-[8px] tracking-[0.3em] text-mist mt-1 uppercase">
              Mumbai
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative font-label text-[10px] text-body hover:text-gold tracking-[0.2em] transition-colors py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Call to action & Hamburger */}
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center font-label text-[9px] tracking-[0.2em] text-gold border border-gold hover:bg-gold hover:text-void px-6 py-2.5 rounded-sm transition-all duration-300"
            >
              Enquire
            </a>

            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-gold hover:text-gold-light focus:outline-none"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-surface/98 backdrop-blur-lg">
          <div className="flex items-center justify-between p-6 md:p-12 border-b border-border">
            <span className="font-display text-xl tracking-[0.15em] text-gold uppercase">
              Aurum Spaces
            </span>
            <button onClick={toggleMobileMenu} className="text-gold focus:outline-none">
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col justify-center flex-1 px-8 py-12 gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={toggleMobileMenu}
                className="mobile-menu-link font-display text-4xl text-champagne hover:text-gold flex items-center justify-between border-b border-border/50 pb-4 transition-colors"
              >
                {link.name}
                <ArrowUpRight size={24} className="text-gold" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={toggleMobileMenu}
              className="mobile-menu-link mt-8 w-full inline-flex items-center justify-center font-label text-[11px] tracking-[0.2em] text-void bg-gold px-6 py-4 rounded-sm"
            >
              Enquire
            </a>
          </div>
        </div>
      )}
    </>
  );
}
