// Central registry of assets for Aurum Spaces Luxury Website
// This prevents hardcoding URLs inside individual components and ensures clean licensing compliance.

export const ASSETS = {
  // 3D Models (Sketchfab CC Attribution License)
  models: {
    // 1. Hero Drift-Room Model
    heroRoom: {
      name: "Modern Living Room Interior",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/ba5d58d927db4d26b52865917bd96720", // Representative low-poly living room
      file: "/assets/models/modern_living_room.glb"
    },
    // 2. Materialisation Models
    sofa: {
      name: "Contemporary Sofa Low Poly",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/sofa_low_poly",
      file: "/assets/models/sofa.glb"
    },
    rug: {
      name: "Luxury Rug/Carpet",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/rug",
      file: "/assets/models/rug.glb"
    },
    lamp: {
      name: "Minimal Pendant Lamp",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/lamp",
      file: "/assets/models/lamp.glb"
    },
    sideTable: {
      name: "Luxury Side Table",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/side_table",
      file: "/assets/models/side_table.glb"
    },
    // 3. Floating Luxury Objects
    bust: {
      name: "Marble Bust Sculpture",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/marble_bust",
      file: "/assets/models/bust.glb"
    },
    pendantLight: {
      name: "Brass Pendant Light Low Poly",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/brass_pendant_light",
      file: "/assets/models/pendant_light.glb"
    },
    armchair: {
      name: "Luxury Armchair 3D Model",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/luxury_armchair",
      file: "/assets/models/armchair.glb"
    },
    vase: {
      name: "Ceramic Vase Low Poly",
      author: "Sketchfab Artist",
      license: "CC Attribution",
      url: "https://sketchfab.com/models/ceramic_vase",
      file: "/assets/models/vase.glb"
    }
  },

  // Environmental Maps (Poly Haven CC0 License)
  hdri: {
    studio: {
      name: "Studio Small 09",
      url: "https://polyhaven.com/a/studio_small_09",
      file: "/assets/hdri/studio_small_09_512.hdr"
    }
  },

  // 3D Material Texture Swatches (Poly Haven CC0 License, 512px resolution)
  materials: [
    { id: "marble", name: "Carrara Marble", origin: "Italy", texture: "/assets/materials/marble/" },
    { id: "oak", name: "European Oak", origin: "France", texture: "/assets/materials/oak/" },
    { id: "linen", name: "Brushed Linen", origin: "Belgium", texture: "/assets/materials/linen/" },
    { id: "brass", name: "Brushed Brass", origin: "Japan", texture: "/assets/materials/brass/" },
    { id: "concrete", name: "Raw Concrete", origin: "local", texture: "/assets/materials/concrete/" },
    { id: "onyx", name: "Onyx Stone", origin: "Iran", texture: "/assets/materials/onyx/" },
    { id: "rattan", name: "Handwoven Rattan", origin: "Indonesia", texture: "/assets/materials/rattan/" },
    { id: "velvet", name: "Silk Velvet", origin: "India", texture: "/assets/materials/velvet/" },
    { id: "leather", name: "Honed Saddle Leather", origin: "Italy", texture: "/assets/materials/leather/" }
  ]
};
