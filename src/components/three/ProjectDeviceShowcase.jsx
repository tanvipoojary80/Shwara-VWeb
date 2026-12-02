import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

/**
 * Generates an authentic high-DPI CanvasTexture faithfully depicting
 * each actual demo's real UI layout, palette, and content.
 */
function createDemoScreenTexture(projectKey, isMobile = false) {
  const width = isMobile ? 512 : 1024;
  const height = isMobile ? 1024 : 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const pad = isMobile ? 36 : 48;

  if (projectKey === "AURA") {
    ctx.fillStyle = "#f2eee7";
    ctx.fillRect(0, 0, width, height);

    // Top nav
    ctx.fillStyle = "#1a1815";
    ctx.font = `600 ${isMobile ? 24 : 26}px Georgia, serif`;
    ctx.fillText("AURA", pad, pad + 18);
    ctx.font = `500 ${isMobile ? 13 : 14}px sans-serif`;
    ctx.fillStyle = "#7a7066";
    ctx.fillText("NEW IN   SHOP   STORY", width - pad - (isMobile ? 155 : 210), pad + 15);

    // Hero copy
    ctx.fillStyle = "#8c7456";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("NEW COLLECTION · 2026", pad, pad + 88);

    ctx.fillStyle = "#1a1815";
    ctx.font = `400 ${isMobile ? 64 : 84}px Georgia, serif`;
    ctx.fillText("Quiet", pad, pad + 158);
    ctx.font = `italic 400 ${isMobile ? 64 : 84}px Georgia, serif`;
    ctx.fillText("Luxury.", pad, pad + (isMobile ? 222 : 240));

    // Product silhouette cards
    const cardY = isMobile ? 350 : 340;
    const cols = isMobile ? 2 : 3;
    const gap = 20;
    const cardW = (width - pad * 2 - gap * (cols - 1)) / cols;
    const cardH = isMobile ? 250 : 230;
    const tones = ["#dfd5c6", "#3d3028", "#e8e3d9"];
    const names = ["Sienna Blazer", "Luna Silk Dress", "Noa Trouser"];
    const prices = ["₹8,490", "₹6,990", "₹4,290"];

    for (let i = 0; i < cols; i += 1) {
      const x = pad + i * (cardW + gap);
      ctx.fillStyle = tones[i];
      ctx.fillRect(x, cardY, cardW, cardH - 52);

      // Stylized garment silhouette
      ctx.fillStyle = i === 1 ? "#b78f53" : "#1a1815";
      ctx.globalAlpha = 0.14;
      ctx.beginPath();
      ctx.roundRect(x + cardW * 0.28, cardY + 26, cardW * 0.44, cardH - 104, 16);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = "#1a1815";
      ctx.font = "600 15px Georgia, serif";
      ctx.fillText(names[i], x, cardY + cardH - 22);
      ctx.fillStyle = "#7a7066";
      ctx.font = "500 13px sans-serif";
      ctx.fillText(prices[i], x, cardY + cardH - 2);
    }

    if (isMobile) {
      ctx.fillStyle = "#1a1815";
      ctx.fillRect(pad, 650, width - pad * 2, 180);
      ctx.fillStyle = "#f2eee7";
      ctx.font = "italic 34px Georgia, serif";
      ctx.fillText("Less noise. More meaning.", pad + 24, 735);
      ctx.fillStyle = "#b78f53";
      ctx.font = "600 13px sans-serif";
      ctx.fillText("BAG (2) · EXPLORE COLLECTION →", pad + 24, 790);
    }
  } else if (projectKey === "Bloom & Brew") {
    ctx.fillStyle = "#f6efdf";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#29372c";
    ctx.font = `700 ${isMobile ? 24 : 26}px Georgia, serif`;
    ctx.fillText("Bloom & Brew", pad, pad + 18);

    ctx.fillStyle = "#5d7455";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("COFFEE · BRUNCH · GOOD DAYS", pad, pad + 84);

    ctx.fillStyle = "#29372c";
    ctx.font = `400 ${isMobile ? 54 : 74}px Georgia, serif`;
    ctx.fillText("Made for", pad, pad + 148);
    ctx.font = `italic 400 ${isMobile ? 54 : 74}px Georgia, serif`;
    ctx.fillStyle = "#5d7455";
    ctx.fillText("slow mornings.", pad, pad + (isMobile ? 206 : 220));

    // Botanical circle & cup illustration on right (desktop) or middle (mobile)
    const cx = isMobile ? width / 2 : width - 220;
    const cy = isMobile ? 410 : 210;
    ctx.fillStyle = "#e4ead9";
    ctx.beginPath();
    ctx.arc(cx, cy, isMobile ? 115 : 135, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7a4e32";
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4e5d3";
    ctx.font = "44px Georgia, serif";
    ctx.fillText("♥", cx - 18, cy + 15);

    // Menu cards
    const mY = isMobile ? 590 : 390;
    const items = [
      { name: "Honey Cinnamon Latte", price: "₹220" },
      { name: "Cold Vanilla Cloud", price: "₹250" },
      { name: "Garden Toast", price: "₹320" },
    ];
    const cols = isMobile ? 1 : 3;
    const gap = 18;
    const cardW = (width - pad * 2 - gap * (cols - 1)) / cols;
    items.slice(0, isMobile ? 3 : 3).forEach((it, idx) => {
      const x = isMobile ? pad : pad + idx * (cardW + gap);
      const y = isMobile ? mY + idx * 112 : mY;
      ctx.fillStyle = "#fff9ed";
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, isMobile ? 96 : 185, 18);
      ctx.fill();
      ctx.strokeStyle = "#dfd7c3";
      ctx.stroke();

      ctx.fillStyle = "#29372c";
      ctx.font = "600 17px Georgia, serif";
      ctx.fillText(it.name, x + 20, y + 46);
      ctx.fillStyle = "#5d7455";
      ctx.font = "700 15px sans-serif";
      ctx.fillText(it.price, x + 20, y + (isMobile ? 76 : 145));
    });
  } else if (projectKey === "NOVA SPACE") {
    ctx.fillStyle = "#e9e7e1";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#1d1d1b";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("NOVA SPACE", pad, pad + 16);

    ctx.fillStyle = "#6e6a61";
    ctx.font = "600 12px sans-serif";
    ctx.fillText("INTERIOR ARCHITECTURE / CONCEPT STUDIO", pad, pad + 78);

    ctx.fillStyle = "#1d1d1b";
    ctx.font = `400 ${isMobile ? 54 : 74}px sans-serif`;
    ctx.fillText("Spaces made", pad, pad + 145);
    ctx.font = `italic 400 ${isMobile ? 54 : 74}px Georgia, serif`;
    ctx.fillText("meaningful.", pad, pad + (isMobile ? 202 : 216));

    // Architectural room elevation
    const rY = isMobile ? 340 : 320;
    const rH = isMobile ? 480 : 260;
    ctx.fillStyle = "#d9d4ca";
    ctx.fillRect(pad, rY, width - pad * 2, rH);
    ctx.fillStyle = "#c4b6a4";
    ctx.fillRect(pad + 36, rY + 34, (width - pad * 2) * 0.45, rH - 90);
    ctx.fillStyle = "#f4f1ea";
    ctx.fillRect(pad + 68, rY + 56, 110, 120);
    // Minimal sofa & plinth
    ctx.fillStyle = "#8a7a68";
    ctx.fillRect(width - pad - 240, rY + rH - 96, 190, 56);
    ctx.fillStyle = "#1d1d1b";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("SERENE HOUSE · CONCEPT 01", pad + 26, rY + rH - 22);
  } else if (projectKey === "FitFlow") {
    ctx.fillStyle = "#080b0f";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 24px sans-serif";
    ctx.fillText("FIT", pad, pad + 18);
    ctx.fillStyle = "#b9ff38";
    ctx.fillText("FLOW", pad + 42, pad + 18);

    ctx.fillStyle = "#b9ff38";
    ctx.font = "600 13px sans-serif";
    ctx.fillText("TRAIN SMARTER · MOVE STRONGER", pad, pad + 82);

    ctx.fillStyle = "#ffffff";
    ctx.font = `700 ${isMobile ? 56 : 78}px sans-serif`;
    ctx.fillText("Build your", pad, pad + 148);
    ctx.fillStyle = "#b9ff38";
    ctx.fillText("strongest self.", pad, pad + (isMobile ? 210 : 225));

    // Weekly dashboard bars
    const dY = isMobile ? 370 : 320;
    ctx.fillStyle = "#11161c";
    ctx.beginPath();
    ctx.roundRect(pad, dY, width - pad * 2, isMobile ? 460 : 255, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "#89929d";
    ctx.font = "600 12px sans-serif";
    ctx.fillText("DEMO ACTIVITY DASHBOARD · YOUR WEEK", pad + 28, dY + 42);

    const bars = [0.45, 0.72, 0.55, 0.88, 0.65, 0.92, 0.6];
    const barGap = isMobile ? 20 : 32;
    const barW = (width - pad * 2 - 56 - barGap * 6) / 7;
    bars.forEach((b, i) => {
      const bx = pad + 28 + i * (barW + barGap);
      const maxH = isMobile ? 240 : 140;
      const bh = maxH * b;
      const by = dY + (isMobile ? 360 : 215) - bh;
      ctx.fillStyle = i === 5 ? "#b9ff38" : "#243040";
      ctx.beginPath();
      ctx.roundRect(bx, by, barW, bh, 8);
      ctx.fill();
    });
  } else {
    // StayScape
    ctx.fillStyle = "#eee5d3";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#123e49";
    ctx.font = "600 24px Georgia, serif";
    ctx.fillText("StayScape", pad, pad + 18);

    ctx.fillStyle = "#d8845e";
    ctx.font = "600 12px sans-serif";
    ctx.fillText("CURATED STAYS · BEAUTIFUL PLACES", pad, pad + 82);

    ctx.fillStyle = "#123e49";
    ctx.font = `400 ${isMobile ? 54 : 74}px Georgia, serif`;
    ctx.fillText("Find your", pad, pad + 148);
    ctx.font = `italic 400 ${isMobile ? 54 : 74}px Georgia, serif`;
    ctx.fillText("next escape.", pad, pad + (isMobile ? 206 : 220));

    // Coastal landscape & stay cards
    const lY = isMobile ? 350 : 325;
    ctx.fillStyle = "#123e49";
    ctx.beginPath();
    ctx.roundRect(pad, lY, width - pad * 2, isMobile ? 480 : 255, 24);
    ctx.fill();

    // Sun & mountains inside landscape
    ctx.fillStyle = "#d8845e";
    ctx.beginPath();
    ctx.arc(width - pad - 110, lY + 78, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#3f8b8b";
    ctx.fillRect(pad, lY + (isMobile ? 320 : 165), width - pad * 2, isMobile ? 160 : 90);

    ctx.fillStyle = "#eee5d3";
    ctx.font = "600 18px Georgia, serif";
    ctx.fillText("Azure Cove · ₹8,500 / night", pad + 28, lY + (isMobile ? 410 : 218));
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function LaptopModel({ screenTexture, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.04;
  });

  return (
    <group ref={groupRef} rotation={[0.16, -0.25, 0]}>
      {/* Base keyboard deck */}
      <mesh position={[0, -0.78, 0.65]} rotation={[0.06, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.09, 2.05]} />
        <meshStandardMaterial color="#2a0918" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Champagne gold trackpad/trim */}
      <mesh position={[0, -0.73, 1.18]} rotation={[0.06, 0, 0]}>
        <boxGeometry args={[0.92, 0.015, 0.56]} />
        <meshStandardMaterial color="#d4af77" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Hinge */}
      <mesh position={[0, -0.72, -0.34]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 2.4, 24]} />
        <meshStandardMaterial color="#d4af77" metalness={0.94} roughness={0.16} />
      </mesh>
      {/* Display lid */}
      <group position={[0, 0.28, -0.44]} rotation={[-0.12, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[3.2, 2.02, 0.06]} />
          <meshStandardMaterial color="#241519" metalness={0.86} roughness={0.22} />
        </mesh>
        {/* Gold outer rim */}
        <mesh position={[0, 0, 0.031]}>
          <planeGeometry args={[3.08, 1.9]} />
          <meshStandardMaterial color="#d4af77" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Screen */}
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[2.98, 1.82]} />
          <meshBasicMaterial map={screenTexture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function PhoneModel({ screenTexture, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.05;
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.22, 0]}>
      <mesh castShadow>
        <boxGeometry args={[1.44, 2.86, 0.14]} />
        <meshStandardMaterial color="#d4af77" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0, 0.072]}>
        <boxGeometry args={[1.34, 2.74, 0.02]} />
        <meshStandardMaterial color="#18080e" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[1.24, 2.58]} />
        <meshBasicMaterial map={screenTexture} toneMapped={false} />
      </mesh>
      {/* Dynamic notch */}
      <mesh position={[0, 1.22, 0.088]}>
        <boxGeometry args={[0.38, 0.07, 0.01]} />
        <meshStandardMaterial color="#110509" />
      </mesh>
    </group>
  );
}

function FallbackDevicePreview({ project, viewMode }) {
  return (
    <div className={`svw-device-fallback svw-device-fallback--${viewMode}`}>
      <div
        className="svw-device-fallback-frame"
        style={{ borderColor: project.accent }}
      >
        <div className="svw-device-fallback-bar">
          <span />
          <span />
          <span />
          <small>{project.domain}</small>
        </div>
        <div
          className="svw-device-fallback-screen"
          style={{ background: project.bgTint }}
        >
          <span style={{ color: project.accent }}>{project.category}</span>
          <h4>{project.title}</h4>
          <p>{project.subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectDeviceShowcase({ project, viewMode }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onChange);

    let observer;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      motionQuery.removeEventListener("change", onChange);
      observer?.disconnect();
    };
  }, []);

  const laptopTex = useMemo(
    () => createDemoScreenTexture(project.key, false),
    [project.key]
  );
  const phoneTex = useMemo(
    () => createDemoScreenTexture(project.key, true),
    [project.key]
  );

  useEffect(() => {
    return () => {
      laptopTex?.dispose();
      phoneTex?.dispose();
    };
  }, [laptopTex, phoneTex]);

  const canRenderWebGL = useMemo(() => {
    if (typeof window === "undefined") return false;
    try {
      const c = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))
      );
    } catch {
      return false;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="svw-project-3d-stage"
      data-cursor="drag"
      aria-label={`Interactive 3D ${viewMode} preview of ${project.title}. Drag to rotate.`}
    >
      {!canRenderWebGL ? (
        <FallbackDevicePreview project={project} viewMode={viewMode} />
      ) : (
        <WebGLErrorBoundary
          fallback={<FallbackDevicePreview project={project} viewMode={viewMode} />}
        >
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.25, 4.9], fov: 38 }}
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.75} color="#fff0df" />
            <directionalLight position={[4, 5, 5]} intensity={1.7} color="#fff0df" />
            <directionalLight position={[-4, -2, 3]} intensity={1.1} color="#d4af77" />

            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#fff0df"
                position={[0, 5, 4]}
                scale={[7, 3, 1]}
              />
              <Lightformer
                form="ring"
                intensity={1.8}
                color="#d4af77"
                position={[-4, 1, 2]}
                scale={3}
              />
            </Environment>

            <Float
              speed={reducedMotion ? 0 : 1.1}
              rotationIntensity={reducedMotion ? 0 : 0.12}
              floatIntensity={reducedMotion ? 0 : 0.18}
            >
              {viewMode === "mobile" ? (
                <PhoneModel screenTexture={phoneTex} reducedMotion={reducedMotion} />
              ) : (
                <LaptopModel screenTexture={laptopTex} reducedMotion={reducedMotion} />
              )}
            </Float>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.75}
              rotateSpeed={0.65}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
      <div className="svw-drag-hint">Drag device to rotate in 3D</div>
    </div>
  );
}

export default ProjectDeviceShowcase;
