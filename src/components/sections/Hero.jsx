"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  const threeContainerRef = useRef(null);
  const babylonContainerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // 1. Mobile & motion preference check
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 2. Headline Animation
    gsap.fromTo(
      ".hero-title-line",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power4.out", delay: 0.5 }
    );
    gsap.fromTo(
      ".hero-sub",
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power2.out", delay: 1.0 }
    );
    gsap.fromTo(
      ".hero-cta",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 1.2 }
    );

    // Refresh ScrollTrigger to ensure layouts align
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    if (prefersReducedMotion || window.innerWidth < 768) {
      window.removeEventListener("resize", checkMobile);
      return;
    }

    // 3. Desktop Three.js Particle Convergence (Stage 1: 0 - 2.5s)
    let threeActive = true;
    let threeRenderer, threeScene, threeCamera, threeParticles;
    let threeCanvas;

    // Synchronous GSAP Timeline Creation
    const transitionObj = { progress: 0 };
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: true,
      }
    });

    // 0 -> 60%: Particles converge
    tl.to(transitionObj, {
      progress: 1,
      duration: 0.6,
    }, 0);

    // 60% -> 80%: Crossfade to BabylonJS
    tl.to(threeContainerRef.current, { opacity: 0, duration: 0.2 }, 0.6);
    tl.to(babylonContainerRef.current, { opacity: 1, duration: 0.2 }, 0.6);

    const initThree = async () => {
      try {
      console.log("[Hero] Initiating Three.js particle convergence scene...");
      const THREE = await import("three");
      if (!threeActive) return;
      if (!threeContainerRef.current) {
        console.error("[Hero] threeContainerRef is not mounted!");
        return;
      }

      threeCanvas = document.createElement("canvas");
      threeCanvas.style.position = "absolute";
      threeCanvas.style.inset = "0";
      threeCanvas.style.width = "100%";
      threeCanvas.style.height = "100%";
      threeCanvas.style.pointerEvents = "none";
      threeContainerRef.current.appendChild(threeCanvas);

      const width = window.innerWidth;
      const height = window.innerHeight;
      threeCanvas.width = width;
      threeCanvas.height = height;

      threeScene = new THREE.Scene();
      threeCamera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      threeCamera.position.z = 6;

      threeRenderer = new THREE.WebGLRenderer({
        canvas: threeCanvas,
        alpha: true,
        antialias: true,
      });
      threeRenderer.setSize(width, height);

      // Create room outline particles
      const particleCount = 1200;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const targetPositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        // Random outer shell
        positions[i * 3] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 15;

        // Target wireframe room coordinates (floorplan grid box)
        const u = Math.random();
        if (u < 0.3) {
          // Floor plane
          targetPositions[i * 3] = (Math.random() - 0.5) * 6;
          targetPositions[i * 3 + 1] = -2;
          targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        } else if (u < 0.6) {
          // Back wall plane
          targetPositions[i * 3] = (Math.random() - 0.5) * 6;
          targetPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
          targetPositions[i * 3 + 2] = -3;
        } else {
          // Side wall columns
          targetPositions[i * 3] = Math.random() > 0.5 ? 3 : -3;
          targetPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
          targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        }
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      
      const material = new THREE.PointsMaterial({
        color: 0xc9a96e,
        size: 0.05,
        transparent: true,
        opacity: 0.8,
      });

      threeParticles = new THREE.Points(geometry, material);
      threeScene.add(threeParticles);

      const initialPositions = new Float32Array(positions);

      // Bind the update logic to the GSAP timeline created synchronously
      tl.eventCallback("onUpdate", () => {
        if (!geometry.attributes.position) return;
        const pos = geometry.attributes.position.array;
        const p = transitionObj.progress;
        for (let i = 0; i < pos.length; i++) {
          pos[i] = initialPositions[i] + (targetPositions[i] - initialPositions[i]) * p;
        }
        geometry.attributes.position.needsUpdate = true;
      });

      const animate = () => {
        if (!threeActive) return;
        requestAnimationFrame(animate);

        threeParticles.rotation.y += 0.005;
        threeRenderer.render(threeScene, threeCamera);
      };
      animate();
      console.log("[Hero] Three.js GSAP animation started.");
      } catch (err) {
        console.error("[Hero] Three.js init failed:", err);
      }
    };

    // 4. Desktop BabylonJS Room Drift
    let babylonActive = true;
    let babylonEngine, babylonScene, babylonCamera;
    let babylonCanvas;
    const initBabylon = async () => {
      try {
      console.log("[Hero] Initiating BabylonJS room scene...");
      const BABYLON = await import("@babylonjs/core");
      await import("@babylonjs/loaders/glTF");
      if (!babylonActive) return;
      if (!babylonContainerRef.current) {
        console.error("[Hero] babylonContainerRef is not mounted!");
        return;
      }

      babylonCanvas = document.createElement("canvas");
      babylonCanvas.style.position = "absolute";
      babylonCanvas.style.inset = "0";
      babylonCanvas.style.width = "100%";
      babylonCanvas.style.height = "100%";
      babylonCanvas.style.pointerEvents = "none";
      babylonContainerRef.current.appendChild(babylonCanvas);

      const width = window.innerWidth;
      const height = window.innerHeight;
      babylonCanvas.width = width;
      babylonCanvas.height = height;

      console.log("[Hero] Creating BabylonJS Engine...");
      babylonEngine = new BABYLON.Engine(babylonCanvas, true);
      babylonScene = new BABYLON.Scene(babylonEngine);
      babylonScene.clearColor = new BABYLON.Color4(0.02, 0.02, 0.04, 1);

      // Camera with drift parameters
      babylonCamera = new BABYLON.FreeCamera("camera", new BABYLON.Vector3(0, 1.2, -6), babylonScene);
      babylonCamera.setTarget(BABYLON.Vector3.Zero());

      // Volumetric beam emulation light
      const keyLight = new BABYLON.SpotLight(
        "spotLight",
        new BABYLON.Vector3(2, 6, -2),
        new BABYLON.Vector3(-0.3, -1, 0.3),
        Math.PI / 3,
        2,
        babylonScene
      );
      keyLight.diffuse = new BABYLON.Color3(0.95, 0.88, 0.75);
      keyLight.intensity = 15;

      const hemiLight = new BABYLON.HemisphericLight("hemiLight", new BABYLON.Vector3(0, 1, 0), babylonScene);
      hemiLight.intensity = 0.15;
      hemiLight.groundColor = new BABYLON.Color3(0.1, 0.1, 0.2);

      // Generative mockup wireframe geometry to avoid Sketchfab loading timeout
      const roomBox = BABYLON.MeshBuilder.CreateBox("room", { width: 6, height: 4, depth: 8 }, babylonScene);
      roomBox.material = new BABYLON.StandardMaterial("roomMat", babylonScene);
      roomBox.material.wireframe = true;
      roomBox.material.diffuseColor = new BABYLON.Color3(0.2, 0.2, 0.3);
      roomBox.position.y = 0.5;

      // Drift loop variables
      let time = 0;
      babylonEngine.runRenderLoop(() => {
        time += 0.003;
        // Slow autonomous camera drift (under 0.02 rad/s)
        if (babylonCamera) {
          babylonCamera.position.x = Math.sin(time) * 0.4;
          babylonCamera.position.y = 1.2 + Math.cos(time * 0.5) * 0.1;
        }
        babylonScene.render();
      });
      console.log("[Hero] BabylonJS render loop running.");
      } catch (err) {
        console.error("[Hero] BabylonJS init failed:", err);
      }
    };

    initThree().catch(err => console.error("[Hero] initThree rejected:", err));
    initBabylon().catch(err => console.error("[Hero] initBabylon rejected:", err));

    return () => {
      window.removeEventListener("resize", checkMobile);
      threeActive = false;
      babylonActive = false;
      tl.kill();
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === containerRef.current) {
          t.kill(true);
        }
      });
      if (threeRenderer) {
        threeRenderer.dispose();
        threeRenderer.forceContextLoss();
        if (threeCanvas && threeCanvas.parentNode) threeCanvas.parentNode.removeChild(threeCanvas);
      }
      if (babylonEngine) {
        babylonEngine.dispose();
        if (babylonCanvas && babylonCanvas.parentNode) babylonCanvas.parentNode.removeChild(babylonCanvas);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-screen h-screen flex flex-col justify-end bg-void select-none overflow-hidden"
    >
      {/* 1. Particle Layer (Three.js) */}
      <div
        ref={threeContainerRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-100"
      />

      {/* 2. Photo Drift Layer (BabylonJS) */}
      <div
        ref={babylonContainerRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-0"
      />

      {/* Mobile static fallback */}
      {isMobile && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-color-dodge pointer-events-none"
          style={{ backgroundImage: "url('/assets/hero_mobile_fallback.webp')" }}
        />
      )}

      {/* 3. Text Overlay Panel */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-32 flex flex-col items-start gap-6">
        <div className="font-label text-[10px] tracking-[0.3em] text-gold uppercase hero-sub">
          Luxury Residential Interiors · Mumbai
        </div>

        <h1 className="text-5xl md:text-8xl font-display font-light text-ivory tracking-wide leading-tight max-w-3xl">
          <span className="block overflow-hidden">
            <span className="block hero-title-line">Spaces</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block hero-title-line text-gold italic">that breathe.</span>
          </span>
        </h1>

        <div className="flex flex-wrap gap-4 mt-4 hero-cta">
          <a
            href="#portfolio"
            className="font-label text-[10px] tracking-[0.2em] text-void bg-gold hover:bg-gold-light px-8 py-3.5 rounded-sm transition-colors"
          >
            Explore Work
          </a>
          <a
            href="#contact"
            className="font-label text-[10px] tracking-[0.2em] text-gold border border-gold hover:bg-gold/10 px-8 py-3.5 rounded-sm transition-colors"
          >
            Begin a Project
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="font-label text-[8px] tracking-[0.25em] text-mist">
          Scroll to Enter
        </span>
        <ArrowDown size={14} className="text-gold animate-bounce" />
      </div>
    </section>
  );
}
