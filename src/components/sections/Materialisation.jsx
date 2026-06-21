"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ──────────────────────────────────────────────────────────────────────
   PROCEDURAL FURNITURE BUILDERS
   Each returns a THREE.Group with realistic compound geometry.
   ────────────────────────────────────────────────────────────────────── */

function createSofa() {
  const g = new THREE.Group();
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.85, metalness: 0.05, transparent: true, opacity: 0 });
  const frameMat   = new THREE.MeshStandardMaterial({ color: 0x5c4a32, roughness: 0.7,  metalness: 0.1,  transparent: true, opacity: 0 });
  const legMat     = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.3,  metalness: 0.6,  transparent: true, opacity: 0 });

  // Seat base
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.25, 0.8), frameMat);
  seat.position.set(0, -1.15, 0);
  g.add(seat);

  // Back rest
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.6, 0.12), frameMat);
  back.position.set(0, -0.72, -0.34);
  g.add(back);

  // Left armrest
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.8), frameMat);
  armL.position.set(-0.94, -0.85, 0);
  g.add(armL);

  // Right armrest
  const armR = armL.clone();
  armR.position.set(0.94, -0.85, 0);
  g.add(armR);

  // Seat cushions (3)
  for (let i = -1; i <= 1; i++) {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.65), cushionMat);
    cushion.position.set(i * 0.63, -0.96, 0.02);
    g.add(cushion);
  }

  // Back cushions (3)
  for (let i = -1; i <= 1; i++) {
    const bCushion = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.1), cushionMat);
    bCushion.position.set(i * 0.63, -0.72, -0.22);
    g.add(bCushion);
  }

  // 4 legs (tapered cylinders)
  const legGeo = new THREE.CylinderGeometry(0.02, 0.025, 0.2, 8);
  const positions = [[-0.9, -1.38, 0.3], [0.9, -1.38, 0.3], [-0.9, -1.38, -0.3], [0.9, -1.38, -0.3]];
  positions.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(x, y, z);
    g.add(leg);
  });

  g.userData.mats = [cushionMat, frameMat, legMat];
  return g;
}

function createCoffeeTable() {
  const g = new THREE.Group();
  const topMat = new THREE.MeshStandardMaterial({ color: 0xd4c4a8, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0 }); // marble-ish
  const legMat = new THREE.MeshStandardMaterial({ color: 0xb8860b, roughness: 0.3,  metalness: 0.7, transparent: true, opacity: 0 }); // brass legs

  // Tabletop (rounded)
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 32), topMat);
  top.position.set(0, -1.2, 0);
  g.add(top);

  // 3 brass legs (angled outward)
  const legGeo = new THREE.CylinderGeometry(0.015, 0.02, 0.35, 8);
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(legGeo, legMat);
    leg.position.set(Math.cos(angle) * 0.25, -1.4, Math.sin(angle) * 0.25);
    leg.rotation.x = Math.sin(angle) * 0.1;
    leg.rotation.z = -Math.cos(angle) * 0.1;
    g.add(leg);
  }

  g.userData.mats = [topMat, legMat];
  return g;
}

function createPendantLamp() {
  const g = new THREE.Group();
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0xf5e6c8, roughness: 0.4, metalness: 0.3, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const cordMat  = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.5, metalness: 0.4, transparent: true, opacity: 0 });
  const bulbMat  = new THREE.MeshStandardMaterial({ color: 0xfff8e7, roughness: 0.1, metalness: 0.0, transparent: true, opacity: 0, emissive: 0xfff0d0, emissiveIntensity: 0.8 });

  // Shade (inverted cone)
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.2, 16, 1, true), shadeMat);
  shade.position.set(0, 0.9, 0);
  shade.rotation.x = Math.PI; // flip
  g.add(shade);

  // Cord
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6), cordMat);
  cord.position.set(0, 1.2, 0);
  g.add(cord);

  // Bulb
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), bulbMat);
  bulb.position.set(0, 0.82, 0);
  g.add(bulb);

  // Practical light from lamp
  const lampLight = new THREE.PointLight(0xffe8c0, 4, 5, 2);
  lampLight.position.set(0, 0.8, 0);
  g.add(lampLight);

  g.userData.mats = [shadeMat, cordMat, bulbMat];
  g.userData.light = lampLight;
  return g;
}

function createSideTable() {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.6, metalness: 0.05, transparent: true, opacity: 0 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xb8860b, roughness: 0.3, metalness: 0.7, transparent: true, opacity: 0 });

  // Top surface
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.4), woodMat);
  top.position.set(0, -0.7, 0);
  g.add(top);

  // Middle shelf
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.02, 0.35), woodMat);
  shelf.position.set(0, -1.05, 0);
  g.add(shelf);

  // 4 legs
  const legGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.8, 8);
  [[-0.17, -1.08, 0.17], [0.17, -1.08, 0.17], [-0.17, -1.08, -0.17], [0.17, -1.08, -0.17]].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, metalMat);
    leg.position.set(x, y, z);
    g.add(leg);
  });

  // Decorative vase on top
  const vaseMat = new THREE.MeshStandardMaterial({ color: 0xc4a882, roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0 });
  const vaseBody = new THREE.Mesh(new THREE.LatheGeometry(
    [new THREE.Vector2(0, 0), new THREE.Vector2(0.06, 0.02), new THREE.Vector2(0.08, 0.08),
     new THREE.Vector2(0.07, 0.15), new THREE.Vector2(0.04, 0.2), new THREE.Vector2(0.035, 0.22)], 16
  ), vaseMat);
  vaseBody.position.set(0.05, -0.68, 0.05);
  g.add(vaseBody);

  g.userData.mats = [woodMat, metalMat, vaseMat];
  return g;
}

function createRug() {
  const g = new THREE.Group();
  const rugMat = new THREE.MeshStandardMaterial({ color: 0x7a6652, roughness: 0.95, metalness: 0, transparent: true, opacity: 0, side: THREE.DoubleSide });

  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.8), rugMat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, -1.48, 0);
  g.add(rug);

  // Rug border (slightly darker)
  const borderMat = new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.95, metalness: 0, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const border = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.25, 4, 1), borderMat);
  border.rotation.x = -Math.PI / 2;
  border.rotation.z = Math.PI / 4;
  border.position.set(0, -1.479, 0);
  border.scale.set(1.1, 0.75, 1);
  g.add(border);

  g.userData.mats = [rugMat, borderMat];
  return g;
}

/* ──────────────────────────────────────────────────────────────────────
   MATERIALISATION COMPONENT
   ────────────────────────────────────────────────────────────────────── */

export default function Materialisation() {
  const containerRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const [stage, setStage] = useState("Vision (Wireframe)");
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) {
      setStage("Reality (Lit Space)");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inViewport || typeof window === "undefined" || window.innerWidth < 768) return;

    gsap.registerPlugin(ScrollTrigger);

    let renderer, scene, camera;
    let furnitureGroups = [];
    let wireframeObjects = [];
    let allMaterials = [];
    let lampLight = null;
    let active = true;
    let threeCanvas;

    const initThree = () => {
      try {
        if (!canvasContainerRef.current) return;

        threeCanvas = document.createElement("canvas");
        threeCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:auto;";
        canvasContainerRef.current.appendChild(threeCanvas);

        const width = canvasContainerRef.current.clientWidth || window.innerWidth;
        const height = canvasContainerRef.current.clientHeight || window.innerHeight;

        // ── Scene ──
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a0a14, 0.04);

        // ── Camera ──
        camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
        camera.position.set(0, 0.2, 2.2);
        camera.lookAt(0, -0.3, -1);

        // ── Renderer ──
        renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x0a0a14, 1);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        window.threeDebug = { scene, camera, renderer };

        // ══════════════════════════════════════════════════════════════
        //  LIGHTING
        // ══════════════════════════════════════════════════════════════

        // 1. Ambient (low, warm)
        scene.add(new THREE.AmbientLight(0xffe8c0, 4.0)); 

        // 2. Hemisphere (sky/ground)
        const hemi = new THREE.HemisphereLight(0xccd0e0, 0x3a2a1a, 4.0); 
        scene.add(hemi);

        // 3. Key light — warm directional, casts shadows.
        const keyLight = new THREE.DirectionalLight(0xffeedd, 12.0);
        keyLight.position.set(1.5, 1.4, 1);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.camera.near = 0.1;
        keyLight.shadow.camera.far = 10;
        keyLight.shadow.camera.left = -3;
        keyLight.shadow.camera.right = 3;
        keyLight.shadow.camera.top = 3;
        keyLight.shadow.camera.bottom = -3;
        keyLight.shadow.bias = -0.002;
        scene.add(keyLight);

        // 4. Fill light — cool blue from opposite side
        const fillLight = new THREE.DirectionalLight(0xc0d0ff, 6.0);
        fillLight.position.set(-2, 1.0, 1.5);
        scene.add(fillLight);

        // 5. Rim/back light — warm accent from behind, inside the room
        const rimLight = new THREE.DirectionalLight(0xffd699, 6.0);
        rimLight.position.set(0, 1.2, -2.5);
        scene.add(rimLight);

        // ══════════════════════════════════════════════════════════════
        //  ROOM SHELL — walls, floor, ceiling
        // ══════════════════════════════════════════════════════════════

        const wallMat = new THREE.MeshStandardMaterial({
          color: 0x14141d, // back wall: warm dark neutral (#14141D --elevated)
          roughness: 0.8,
          metalness: 0.05,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0,
        });
        
        const sideWallMat = wallMat.clone();
        sideWallMat.color.setHex(0x2a2a3a); // darker side walls for contrast

        // Floor
        const floorMat = new THREE.MeshStandardMaterial({
          color: 0x222222,
          roughness: 0.9,
          metalness: 0.1,
          transparent: true,
          opacity: 0,
        });
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -1.5;
        floor.receiveShadow = true;
        scene.add(floor);

        // Add a subtle grid to the floor to give perspective
        const grid = new THREE.GridHelper(5, 10, 0x000000, 0x000000);
        grid.position.y = -1.49;
        grid.material.transparent = true;
        grid.material.opacity = 0;
        scene.add(grid);

        // Back wall
        const backWall = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), wallMat);
        backWall.position.set(0, 0.5, -3); // slightly wider and taller
        backWall.receiveShadow = true;
        scene.add(backWall);

        const roomParts = [floor, backWall];
        const roomMats = [floorMat, wallMat];

        // ══════════════════════════════════════════════════════════════
        //  FURNITURE — procedural compound geometry
        // ══════════════════════════════════════════════════════════════

        const sofa = createSofa();
        sofa.position.set(0, 0, -1.8);
        sofa.castShadow = true;
        scene.add(sofa);

        const coffeeTable = createCoffeeTable();
        coffeeTable.position.set(0, 0, -0.3);
        scene.add(coffeeTable);

        const pendantLamp = createPendantLamp();
        pendantLamp.position.set(-0.3, 0, -0.3);
        scene.add(pendantLamp);
        lampLight = pendantLamp.userData.light;
        // Lamp light starts off, turns on in stage 3
        if (lampLight) lampLight.intensity = 0;

        const sideTable = createSideTable();
        sideTable.position.set(1.5, 0, -1.5);
        scene.add(sideTable);

        const rug = createRug();
        rug.position.set(0, 0, -0.8);
        scene.add(rug);

        furnitureGroups = [sofa, coffeeTable, pendantLamp, sideTable, rug];

        // Collect all transparent materials
        furnitureGroups.forEach(fg => {
          if (fg.userData.mats) allMaterials.push(...fg.userData.mats);
        });
        allMaterials.push(...roomMats);
        allMaterials.push(grid.material);

        // CRITICAL FIX: By default, transparent materials in Three.js do not write to the depth buffer.
        // This causes massive occlusion bugs where further objects (like walls/floors) draw OVER closer objects.
        // We force depthWrite = true so they occlude each other properly during the transparency transition.
        allMaterials.forEach(m => {
          if (m.isMeshStandardMaterial || m.isMeshBasicMaterial) {
            m.depthWrite = true;
            m.alphaTest = 0.05; // Helps clean up sorting artifacts at low opacity
          }
        });

        // Enable shadows on furniture meshes
        furnitureGroups.forEach(fg => {
          fg.traverse(child => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
        });

        // ══════════════════════════════════════════════════════════════
        //  WIREFRAME OVERLAY — built from the same geometry
        // ══════════════════════════════════════════════════════════════

        const wireMat = new THREE.LineBasicMaterial({ color: 0xc9a96e, transparent: true, opacity: 1.0, linewidth: 1 });

        // Room wireframe
        roomParts.forEach(part => {
          const edges = new THREE.EdgesGeometry(part.geometry);
          const lines = new THREE.LineSegments(edges, wireMat.clone());
          lines.position.copy(part.position);
          lines.rotation.copy(part.rotation);
          lines.scale.copy(part.scale);
          scene.add(lines);
          wireframeObjects.push(lines);
        });

        // Furniture wireframes — traverse each group's children
        furnitureGroups.forEach(fg => {
          fg.traverse(child => {
            if (child.isMesh) {
              const edges = new THREE.EdgesGeometry(child.geometry, 15);
              const lines = new THREE.LineSegments(edges, wireMat.clone());
              // Convert child's world transform to scene space
              const worldPos = new THREE.Vector3();
              const worldQuat = new THREE.Quaternion();
              const worldScale = new THREE.Vector3();
              child.updateWorldMatrix(true, false);
              child.matrixWorld.decompose(worldPos, worldQuat, worldScale);
              lines.position.copy(worldPos);
              lines.quaternion.copy(worldQuat);
              lines.scale.copy(worldScale);
              scene.add(lines);
              wireframeObjects.push(lines);
            }
          });
        });

        console.log("[Materialisation] Scene initialized —",
          furnitureGroups.length, "furniture groups,",
          wireframeObjects.length, "wireframe edges,",
          allMaterials.length, "materials.",
          "Canvas:", width, "x", height
        );

        // ── Render Loop ──
        const animate = () => {
          if (!active) return;
          requestAnimationFrame(animate);
          renderer.render(scene, camera);
        };
        animate();

      } catch (err) {
        console.error("[Materialisation] Three.js init failed:", err);
      }
    };

    initThree();

    // ══════════════════════════════════════════════════════════════
    //  SCROLL-DRIVEN STAGE TRANSITIONS
    // ══════════════════════════════════════════════════════════════

    const pin = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=1500",
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;

        if (p < 0.33) {
          // ── STAGE 1: WIREFRAME ──
          setStage("Vision (Wireframe)");
          wireframeObjects.forEach(w => { w.material.opacity = 1.0; });
          allMaterials.forEach(m => { 
            m.opacity = 0; 
          });
          if (lampLight) lampLight.intensity = 0;

        } else if (p < 0.66) {
          // ── STAGE 2: MATERIALISING ──
          setStage("Process (Materialising)");
          const t = (p - 0.33) / 0.33; // 0→1
          wireframeObjects.forEach(w => { w.material.opacity = 1.0 - t * 0.85; });
          allMaterials.forEach(m => { 
            m.opacity = t * 0.9; 
          });
          if (lampLight) lampLight.intensity = t * 2;

        } else {
          // ── STAGE 3: REALITY ──
          setStage("Reality (Lit Space)");
          const t = (p - 0.66) / 0.34; // 0→1
          wireframeObjects.forEach(w => { w.material.opacity = (1 - t) * 0.15; });
          allMaterials.forEach(m => { 
            m.opacity = 0.9 + t * 0.1;
          });
          if (lampLight) lampLight.intensity = 2 + t * 3;
          if (t > 0.9) {
            console.log("STAGE 3 p=", p.toFixed(2), "t=", t.toFixed(2), "mat0_opacity=", allMaterials.length > 0 ? allMaterials[0].opacity : "none", "mat0_type=", allMaterials.length > 0 ? allMaterials[0].type : "none");
          }
        }
      },
    });

    return () => {
      active = false;
      pin?.kill();
      if (renderer) {
        renderer.dispose();
        try { renderer.forceContextLoss(); } catch (e) {}
        if (threeCanvas?.parentNode) threeCanvas.parentNode.removeChild(threeCanvas);
      }
    };
  }, [inViewport]);

  return (
    <section
      ref={containerRef}
      id="materialisation"
      className="relative w-screen h-screen bg-void flex items-center justify-center overflow-hidden"
    >
      <div ref={canvasContainerRef} className="absolute inset-0 w-full h-full z-10" />

      {/* Mobile fallback */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:hidden text-center">
        <div className="w-64 h-48 border border-gold/30 rounded-lg flex items-center justify-center bg-surface relative mb-6">
          <span className="font-label text-gold text-[10px] tracking-widest animate-pulse">
            [ WIREFRAME → FULL ROOM ]
          </span>
        </div>
      </div>

      {/* Stage label */}
      <div className="absolute bottom-16 left-6 md:left-12 z-20 flex flex-col gap-1">
        <span className="font-label text-[10px] text-gold tracking-widest">
          05 — MATERIALISATION
        </span>
        <span className="font-display text-2xl text-champagne capitalize transition-all duration-300">
          Stage: {stage}
        </span>
      </div>
    </section>
  );
}
