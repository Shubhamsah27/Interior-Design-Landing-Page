"use client";
import { useEffect, useRef, useState } from "react";

export default function Materials() {
  const containerRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const [activeMaterial, setActiveMaterial] = useState("Calacatta Marble");
  const [isMobile, setIsMobile] = useState(false);
  const [inViewport, setInViewport] = useState(false);

  const materials = [
    { id: "marble", name: "Calacatta Marble", origin: "Carrara, Italy", desc: "Book-matched white marble featuring bold grey and gold veining." },
    { id: "oak", name: "European Oak", origin: "Bordeaux, France", desc: "Quarter-sawn boards offering raw sandblasted organic grain contours." },
    { id: "brass", name: "Brushed Brass", origin: "Kyoto, Japan", desc: "Oxidized brass showing complex micro-brushed golden reflections." },
    { id: "linen", name: "Belgian Linen", origin: "Ghent, Belgium", desc: "Heavy weave organic linen with natural flax texture details." },
    { id: "concrete", name: "Raw Concrete", origin: "Mumbai, India", desc: "Architectural smooth board-formed grey concrete texture." },
    { id: "onyx", name: "Onyx Stone", origin: "Yazd, Iran", desc: "Translucent green/gold onyx panel detailing backlit depths." },
    { id: "rattan", name: "Handwoven Rattan", origin: "Bali, Indonesia", desc: "Traditional open-mesh weave cane providing natural warmth." },
    { id: "velvet", name: "Silk Velvet", origin: "Varanasi, India", desc: "Heavy drape dark emerald silk velvet with deep specular sheen." },
    { id: "leather", name: "Saddle Leather", origin: "Tuscany, Italy", desc: "Vegetable-tanned full-grain leather detailing natural creases." },
  ];

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { rootMargin: "100px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", checkMobile);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!inViewport || isMobile) return;

    let renderer, scene, camera;
    const spheres = [];
    let active = true;
    let isDragging = false;
    let dragTarget = null;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationSpeed = 0.005; // 2rpm ambient spin
    let threeCanvas;

    let handleMouseMove, handleMouseDown, handleMouseUp;

    const initThree = async () => {
      try {
        const THREE = await import("three");
        if (!active) return;
        if (!canvasContainerRef.current) return;

        threeCanvas = document.createElement("canvas");
        threeCanvas.style.width = "100%";
        threeCanvas.style.height = "100%";
        threeCanvas.style.cursor = "grab";
        threeCanvas.className = "w-full h-full cursor-grab active:cursor-grabbing";
        canvasContainerRef.current.appendChild(threeCanvas);

        const width = canvasContainerRef.current.clientWidth;
        const height = canvasContainerRef.current.clientHeight;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
        camera.position.z = 4.8;

        renderer = new THREE.WebGLRenderer({
          canvas: threeCanvas,
          alpha: true,
          antialias: true,
        });
        renderer.setSize(width, height);

        // Light System - cursor tracks azimuth
        const light = new THREE.DirectionalLight(0xfff5e6, 2.5);
        light.position.set(2, 2, 2);
        scene.add(light);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
        scene.add(ambientLight);

        // Materials matching the 9 spheres
        const threeMaterials = [
          new THREE.MeshStandardMaterial({ color: 0xeaeaea, roughness: 0.1, metalness: 0.1 }), // Marble
          new THREE.MeshStandardMaterial({ color: 0xc4a482, roughness: 0.8, metalness: 0.1 }), // Oak
          new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 }), // Brass
          new THREE.MeshStandardMaterial({ color: 0xdad3c6, roughness: 0.9, metalness: 0.0 }), // Linen
          new THREE.MeshStandardMaterial({ color: 0x8e8e8e, roughness: 0.7, metalness: 0.1 }), // Concrete
          new THREE.MeshStandardMaterial({ color: 0x4a5d4e, roughness: 0.2, metalness: 0.3 }), // Onyx
          new THREE.MeshStandardMaterial({ color: 0xe5c185, roughness: 0.85, metalness: 0.0 }), // Rattan
          new THREE.MeshStandardMaterial({ color: 0x0f3b25, roughness: 0.45, metalness: 0.1 }), // Velvet
          new THREE.MeshStandardMaterial({ color: 0x6e473b, roughness: 0.6, metalness: 0.1 }), // Leather
        ];

        // Create 3x3 Grid of spheres
        const sphereGeo = new THREE.SphereGeometry(0.48, 64, 64);
        let index = 0;
        for (let y = 1; y >= -1; y--) {
          for (let x = -1; x <= 1; x++) {
            const mat = threeMaterials[index];
            const sp = new THREE.Mesh(sphereGeo, mat);
            sp.position.set(x * 1.3, y * 1.3, 0);
            sp.userData = { id: materials[index].name };
            scene.add(sp);
            spheres.push(sp);
            index++;
          }
        }

        // Raycasting setup for selection
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        handleMouseMove = (e) => {
          if (!threeCanvas) return;
          const rect = threeCanvas.getBoundingClientRect();
          const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const normY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

          // Shared light azimuth tracks cursor X globally
          light.position.x = normX * 6;

          mouse.set(normX, normY);

          if (isDragging && dragTarget) {
            const deltaMove = {
              x: e.clientX - previousMousePosition.x,
              y: e.clientY - previousMousePosition.y,
            };
            dragTarget.rotation.y += deltaMove.x * 0.01;
            dragTarget.rotation.x += deltaMove.y * 0.01;
          } else {
            // Check for hover to accelerate spin
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(spheres);
            spheres.forEach((s) => {
              s.userData.hovered = false;
            });
            if (intersects.length > 0) {
              intersects[0].object.userData.hovered = true;
            }
          }

          previousMousePosition = {
            x: e.clientX,
            y: e.clientY,
          };
        };

        handleMouseDown = (e) => {
          if (!threeCanvas) return;
          const rect = threeCanvas.getBoundingClientRect();
          mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

          raycaster.setFromCamera(mouse, camera);
          const intersects = raycaster.intersectObjects(spheres);
          if (intersects.length > 0) {
            isDragging = true;
            dragTarget = intersects[0].object;
            setActiveMaterial(dragTarget.userData.id);
            previousMousePosition = {
              x: e.clientX,
              y: e.clientY,
            };
          }
        };

        handleMouseUp = () => {
          isDragging = false;
          dragTarget = null;
        };

        threeCanvas.addEventListener("mousemove", handleMouseMove);
        threeCanvas.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);

        const animate = () => {
          if (!active) return;
          requestAnimationFrame(animate);

          spheres.forEach((s) => {
            if (!isDragging || dragTarget !== s) {
              // Idle ambient spin is 2rpm, hovered speeds up to 8rpm (4x faster)
              const speed = s.userData.hovered ? rotationSpeed * 4 : rotationSpeed;
              s.rotation.y += speed;
            }
          });

          renderer.render(scene, camera);
        };
        animate();
      } catch (err) {
        console.error("[Materials] Three.js init failed:", err);
      }
    };

    initThree();

    return () => {
      active = false;
      if (threeCanvas && handleMouseMove && handleMouseDown) {
        threeCanvas.removeEventListener("mousemove", handleMouseMove);
        threeCanvas.removeEventListener("mousedown", handleMouseDown);
      }
      if (handleMouseUp) {
        window.removeEventListener("mouseup", handleMouseUp);
      }
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
      }
      if (threeCanvas && threeCanvas.parentNode) {
        threeCanvas.parentNode.removeChild(threeCanvas);
      }
    };
  }, [inViewport, isMobile]);

  return (
    <section
      ref={containerRef}
      id="materials"
      className="relative min-h-screen bg-void py-32 px-6 md:px-12 border-t border-border/30"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        {/* Left Column: Swatches list */}
        <div className="w-full md:w-1/2 flex flex-col items-start">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-label text-[10px] text-gold tracking-[0.3em]">
              09 — Materials Lab
            </span>
            <div className="h-[1px] w-12 bg-gold/50" />
          </div>

          <h2 className="font-display text-4xl md:text-5xl text-champagne leading-tight font-light mb-8">
            The Material Lab
          </h2>

          <p className="font-body text-mist text-sm leading-relaxed max-w-md mb-8">
            Hover over the 3D grid spheres to accelerate their spin, click and drag any material to view it in 3D orbit, and watch how it reflects our studio light.
          </p>

          {/* Swatch descriptor */}
          <div className="p-6 bg-surface border border-border/40 rounded-sm w-full">
            <span className="font-label text-[9px] text-gold tracking-widest block mb-1">
              {materials.find((m) => m.name === activeMaterial)?.origin}
            </span>
            <h4 className="font-display text-2xl text-champagne mb-2">
              {activeMaterial}
            </h4>
            <p className="font-body text-mist text-sm leading-relaxed">
              {materials.find((m) => m.name === activeMaterial)?.desc}
            </p>
          </div>
        </div>

        {/* Right Column: 3D Render Panel */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center relative aspect-square bg-surface border border-border/45 rounded-sm overflow-hidden select-none">
          {!isMobile ? (
            <div ref={canvasContainerRef} className="w-full h-full" />
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center h-full">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {materials.map((m) => (
                  <div key={m.name} className="w-16 h-16 rounded-full border border-gold/45 bg-elevated flex items-center justify-center">
                    <span className="font-label text-[8px] text-gold text-center">{m.name.split(" ")[0]}</span>
                  </div>
                ))}
              </div>
              <span className="font-label text-[9px] text-mist tracking-widest">
                [ Interactive rotation disabled on mobile viewports ]
              </span>
            </div>
          )}

          <div className="absolute top-4 right-4 font-label text-[8px] tracking-[0.2em] text-mist uppercase border border-border/40 px-3 py-1 bg-void/80 pointer-events-none">
            DRAG ANY SPHERE
          </div>
        </div>
      </div>
    </section>
  );
}
