import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

function ServiceMesh({ visualType, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const targetY = state.pointer.x * 0.45;
    const targetX = -state.pointer.y * 0.25;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + Math.sin(state.clock.elapsedTime * 0.45) * 0.28,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX + 0.12,
      0.05
    );
  });

  const goldMat = (
    <meshStandardMaterial color="#d4af77" metalness={0.9} roughness={0.18} />
  );
  const burgundyMat = (
    <meshPhysicalMaterial
      color="#800f2f"
      metalness={0.35}
      roughness={0.22}
      clearcoat={0.9}
    />
  );
  const wineMat = (
    <meshStandardMaterial color="#390b20" metalness={0.5} roughness={0.3} />
  );
  const creamMat = (
    <meshStandardMaterial color="#fff0df" metalness={0.15} roughness={0.35} />
  );

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.2}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* 01. Website Development: Floating browser interface */}
        {visualType === "browser" && (
          <group>
            <mesh>
              <boxGeometry args={[2.3, 1.48, 0.08]} />
              {wineMat}
            </mesh>
            <mesh position={[0, 0.62, 0.05]}>
              <boxGeometry args={[2.16, 0.16, 0.03]} />
              {burgundyMat}
            </mesh>
            <mesh position={[-0.86, 0.62, 0.075]}>
              <sphereGeometry args={[0.035, 16, 16]} />
              {goldMat}
            </mesh>
            <mesh position={[-0.75, 0.62, 0.075]}>
              <sphereGeometry args={[0.035, 16, 16]} />
              {creamMat}
            </mesh>
            <mesh position={[-0.45, 0.02, 0.07]}>
              <boxGeometry args={[1.05, 0.82, 0.04]} />
              {creamMat}
            </mesh>
            <mesh position={[0.55, 0.2, 0.09]}>
              <boxGeometry args={[0.78, 0.42, 0.05]} />
              {goldMat}
            </mesh>
            <mesh position={[0.55, -0.28, 0.09]}>
              <boxGeometry args={[0.78, 0.34, 0.05]} />
              {burgundyMat}
            </mesh>
          </group>
        )}

        {/* 02. E-commerce: Shopping bag and product display */}
        {visualType === "bag" && (
          <group position={[0, -0.1, 0]}>
            <mesh position={[0, -0.1, 0]}>
              <boxGeometry args={[1.38, 1.55, 0.62]} />
              {burgundyMat}
            </mesh>
            <mesh position={[0, 0.72, 0.18]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.36, 0.045, 18, 48, Math.PI]} />
              {goldMat}
            </mesh>
            <mesh position={[0, 0.72, -0.18]}>
              <torusGeometry args={[0.36, 0.045, 18, 48, Math.PI]} />
              {goldMat}
            </mesh>
            <mesh position={[0.92, -0.45, 0.35]}>
              <boxGeometry args={[0.62, 0.62, 0.62]} />
              {creamMat}
            </mesh>
            <mesh position={[0.92, -0.12, 0.35]}>
              <boxGeometry args={[0.65, 0.06, 0.65]} />
              {goldMat}
            </mesh>
          </group>
        )}

        {/* 03. Real Estate: Architectural building */}
        {visualType === "building" && (
          <group position={[0, -0.25, 0]}>
            <mesh position={[0, -0.78, 0]}>
              <boxGeometry args={[2.3, 0.12, 1.5]} />
              {wineMat}
            </mesh>
            <mesh position={[-0.4, 0.15, 0]}>
              <boxGeometry args={[0.95, 1.75, 0.9]} />
              {creamMat}
            </mesh>
            <mesh position={[0.48, -0.18, 0.15]}>
              <boxGeometry args={[0.92, 1.08, 0.78]} />
              {burgundyMat}
            </mesh>
            <mesh position={[-0.4, 0.45, 0.47]}>
              <boxGeometry args={[0.68, 0.34, 0.04]} />
              {goldMat}
            </mesh>
            <mesh position={[-0.4, -0.05, 0.47]}>
              <boxGeometry args={[0.68, 0.34, 0.04]} />
              {wineMat}
            </mesh>
            <mesh position={[0.48, 0.02, 0.56]}>
              <boxGeometry args={[0.64, 0.24, 0.04]} />
              {goldMat}
            </mesh>
          </group>
        )}

        {/* 04. Custom Web Applications: Interactive dashboard */}
        {visualType === "dashboard" && (
          <group>
            <mesh>
              <boxGeometry args={[2.35, 1.55, 0.08]} />
              {wineMat}
            </mesh>
            {[-0.68, -0.34, 0, 0.34, 0.68].map((x, idx) => {
              const h = [0.45, 0.85, 0.62, 1.02, 0.76][idx];
              return (
                <mesh
                  key={x}
                  position={[x, -0.52 + h / 2, 0.1]}
                >
                  <boxGeometry args={[0.2, h, 0.12]} />
                  {idx % 2 === 0 ? goldMat : burgundyMat}
                </mesh>
              );
            })}
            <mesh position={[0, 0.48, 0.08]}>
              <boxGeometry args={[1.95, 0.18, 0.04]} />
              {creamMat}
            </mesh>
          </group>
        )}

        {/* 05. Mobile Applications: Rotating smartphone */}
        {visualType === "phone" && (
          <group rotation={[0.08, -0.25, 0.06]}>
            <mesh>
              <boxGeometry args={[1.02, 1.98, 0.11]} />
              {goldMat}
            </mesh>
            <mesh position={[0, 0, 0.062]}>
              <boxGeometry args={[0.9, 1.84, 0.02]} />
              {wineMat}
            </mesh>
            <mesh position={[0, 0.38, 0.09]}>
              <boxGeometry args={[0.72, 0.56, 0.03]} />
              {burgundyMat}
            </mesh>
            <mesh position={[-0.18, -0.25, 0.09]}>
              <boxGeometry args={[0.33, 0.42, 0.03]} />
              {creamMat}
            </mesh>
            <mesh position={[0.19, -0.25, 0.09]}>
              <boxGeometry args={[0.33, 0.42, 0.03]} />
              {goldMat}
            </mesh>
          </group>
        )}

        {/* 06. UI/UX Design: Floating interface layers */}
        {visualType === "layers" && (
          <group rotation={[0.35, -0.45, 0.05]}>
            <mesh position={[0, -0.35, -0.45]}>
              <boxGeometry args={[1.95, 1.25, 0.05]} />
              {wineMat}
            </mesh>
            <mesh position={[0.12, 0, 0]}>
              <boxGeometry args={[1.85, 1.15, 0.05]} />
              {burgundyMat}
            </mesh>
            <mesh position={[0.24, 0.35, 0.45]}>
              <boxGeometry args={[1.65, 0.95, 0.05]} />
              {creamMat}
            </mesh>
            <mesh position={[-0.25, 0.38, 0.55]}>
              <torusGeometry args={[0.22, 0.04, 16, 48]} />
              {goldMat}
            </mesh>
          </group>
        )}

        {/* 07. Payment Integration: Animated payment card */}
        {visualType === "card" && (
          <group rotation={[0.15, -0.3, 0.05]}>
            <mesh>
              <boxGeometry args={[2.15, 1.34, 0.07]} />
              {burgundyMat}
            </mesh>
            <mesh position={[0, 0.25, 0.045]}>
              <boxGeometry args={[2.15, 0.22, 0.015]} />
              {wineMat}
            </mesh>
            <mesh position={[-0.65, -0.1, 0.048]}>
              <boxGeometry args={[0.34, 0.26, 0.025]} />
              {goldMat}
            </mesh>
            <mesh position={[0.62, -0.38, 0.048]}>
              <sphereGeometry args={[0.14, 24, 24]} />
              {goldMat}
            </mesh>
            <mesh position={[0.78, -0.38, 0.046]}>
              <sphereGeometry args={[0.14, 24, 24]} />
              {creamMat}
            </mesh>
          </group>
        )}

        {/* 08. Domain & Hosting: Connected globe and server */}
        {visualType === "globe" && (
          <group>
            <mesh>
              <icosahedronGeometry args={[0.88, 1]} />
              <meshStandardMaterial
                color="#800f2f"
                wireframe
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.62, 32, 32]} />
              {wineMat}
            </mesh>
            <mesh rotation={[0.5, 0.3, 0]}>
              <torusGeometry args={[1.25, 0.024, 18, 96]} />
              {goldMat}
            </mesh>
            <mesh rotation={[-0.6, 0.8, 0.2]}>
              <torusGeometry args={[1.1, 0.018, 18, 96]} />
              {creamMat}
            </mesh>
            <mesh position={[1.22, 0.25, 0.1]}>
              <boxGeometry args={[0.28, 0.42, 0.28]} />
              {goldMat}
            </mesh>
          </group>
        )}
      </Float>
    </group>
  );
}

function ServiceFallback({ service }) {
  return (
    <div className="svw-service-fallback">
      <div className="svw-service-fallback-ring" />
      <span>{service?.number}</span>
      <strong>{service?.shortLabel || service?.title}</strong>
    </div>
  );
}

function ServiceVisualStage({ activeService }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 900px)").matches
      : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 900px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onMobile = (e) => setIsMobile(e.matches);
    const onMotion = (e) => setReducedMotion(e.matches);
    mobileQuery.addEventListener("change", onMobile);
    motionQuery.addEventListener("change", onMotion);

    let observer;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      mobileQuery.removeEventListener("change", onMobile);
      motionQuery.removeEventListener("change", onMotion);
      observer?.disconnect();
    };
  }, []);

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
    <div ref={containerRef} className="svw-service-stage-canvas">
      {!canRenderWebGL || isMobile ? (
        <ServiceFallback service={activeService} />
      ) : (
        <WebGLErrorBoundary fallback={<ServiceFallback service={activeService} />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 4.3], fov: 40 }}
            frameloop={inView && !reducedMotion ? "always" : "demand"}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.65} color="#fff0df" />
            <directionalLight position={[3, 4, 5]} intensity={1.8} color="#fff0df" />
            <directionalLight position={[-4, -2, 3]} intensity={1.1} color="#d4af77" />
            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={3}
                color="#fff0df"
                position={[0, 4, 4]}
                scale={[6, 3, 1]}
              />
              <Lightformer
                form="ring"
                intensity={2}
                color="#d4af77"
                position={[-4, 1, 2]}
                scale={3}
              />
            </Environment>
            <ServiceMesh
              visualType={activeService?.visualType || "browser"}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}

export default ServiceVisualStage;
