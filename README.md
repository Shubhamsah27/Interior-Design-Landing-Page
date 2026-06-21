# Aurum Spaces — Luxury Interior Design Studio

An interactive, high-fidelity luxury interior design landing page featuring advanced scroll-driven animations, 3D room materialisation pipeline, responsive HTML5 video portals, and premium micro-interactions.

Live Demo: [https://main.d3tsvxzs0a7a5s.amplifyapp.com/](https://main.d3tsvxzs0a7a5s.amplifyapp.com/)

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js](https://nextjs.org/) (App Router & React 19)
- **3D Engine**: [Three.js](https://threejs.org/) (WebGL renderer managing custom lighting, procedural furniture building, and shadow maps)
- **Animation Suite**: [GSAP (GreenSock)](https://gsap.com/) & **ScrollTrigger** (orchestrating smooth section transitions, horizontal scrolling, and wireframe-to-reality blending)
- **Styling**: Tailwind CSS & Custom CSS Variables (supporting HSL gold, void, surface, and champagne palettes)
- **Media**: Optimized H.264 MP4 video streams configured with mobile fallback poster states for seamless, hardware-accelerated video portal transitions.

---

## ✨ Features

1. **3D Materialisation Scene**: A scroll-driven WebGL experience showing a wireframe design assemble and materialize into a fully textured and lit luxury living room in real-time.
2. **Process Moodboard Journey**: A horizontal timeline detailing the four stages of design (*Listen, Envision, Craft, Inhabit*) accompanied by staggered desaturated gold-sepia moodboards.
3. **Interactive Portfolio Portal**: A grid of projects featuring 3D tilt interactions on cursor hover, zooming in to trigger responsive, high-performance HTML5 project video tours.
4. **Client Voices & Services**: Fully customized 3D tilt standpoint cards with gold borders and double inset lines.
5. **Custom Cursor**: Custom mouse tracking cursor matching the obsidian/gold luxury aesthetic.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Shubhamsah27/Interior-Design-Landing-Page.git
   cd Interior-Design-Landing-Page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it locally.

### Production Build

To compile a production-ready optimized build:
```bash
npm run build
npm run start
```

---

## ☁️ Deployment on AWS Amplify

The project is configured for one-click hosting on **AWS Amplify**:

1. Connect your fork of this GitHub repository to AWS Amplify.
2. The platform will automatically detect Next.js settings and trigger build pipelines on every `git push` to `main`.
3. Edge delivery is managed globally via Amazon CloudFront CDN, ensuring instant load times.
