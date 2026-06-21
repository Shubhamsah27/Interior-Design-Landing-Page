"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 1. Loading progress simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 2;
        return Math.min(100, next);
      });
    }, 80);

    // 2. Gold canvas particles
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Make particles converge over time
    const particles = [];
    const particleCount = 40;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        targetX: centerX + (Math.random() - 0.5) * 150,
        targetY: centerY + (Math.random() - 0.5) * 60,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.02 + 0.005,
        alpha: Math.random() * 0.5 + 0.3,
      });
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        // Move towards target room outline center
        p.x += (p.targetX - p.x) * p.speed;
        p.y += (p.targetY - p.y) * p.speed;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 110, ${p.alpha})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Resolve transition animation
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      tl.to(".preloader-text", {
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: "power2.in",
      })
        .to(canvasRef.current, {
          opacity: 0,
          duration: 0.5,
        }, "-=0.3")
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
        });
    }
  }, [progress, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-void overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      
      <div className="preloader-text z-10 flex flex-col items-center select-none text-center">
        <h1 className="font-display text-4xl tracking-[0.2em] text-gold uppercase mb-2">
          Aurum Spaces
        </h1>
        <span className="font-label text-[10px] tracking-[0.35em] text-mist mb-12">
          Luxury Interior Architecture
        </span>
        
        {/* Progress Bar Container */}
        <div className="w-48 h-[1px] bg-border relative overflow-hidden mb-4">
          <div
            className="absolute left-0 top-0 h-full bg-gold transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <span className="font-label text-[8px] tracking-[0.2em] text-mist">
          LOADING {progress}%
        </span>
      </div>
    </div>
  );
}
