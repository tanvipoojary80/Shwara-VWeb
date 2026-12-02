
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import WebGLErrorBoundary from "./WebGLErrorBoundary";

function SculpturalCore({ reducedMotion }) {
  const groupRef = useRef(null);
  const knotRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const deviceRef = useRef(null);
  const phoneRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const radius = 2.4 + ((i * 37) % 100) * 0.022;
      const theta = i * 2.39996;
      const phi = ((i * 19) % 100) * 0.0314;

      positions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] =
        (Math.cos(phi) - 0.1) * 2.2;

      positions[i * 3 + 2] =
        radius * Math.sin(phi) * Math.sin(theta);
    }

    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.35;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.05
      );
    }

    if (reducedMotion) return;

    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.18;
      knotRef.current.rotation.x =
        Math.sin(t * 0.35) * 0.16;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.14;
      ringOneRef.current.rotation.x =
        0.8 + Math.sin(t * 0.4) * 0.08;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.11;
      ringTwoRef.current.rotation.y =
        -0.6 + Math.cos(t * 0.3) * 0.08;
    }

    if (deviceRef.current) {
      deviceRef.current.position.y =
        0.72 + Math.sin(t * 0.9) * 0.08;

      deviceRef.current.rotation.y =
        -0.45 + Math.sin(t * 0.45) * 0.08;
    }

    if (phoneRef.current) {
      phoneRef.current.position.y =
        -0.82 + Math.cos(t * 1.1) * 0.08;

      phoneRef.current.rotation.y =
        0.55 + Math.cos(t * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Burgundy Sculpture */}
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <mesh ref={knotRef} castShadow receiveShadow>
          <torusKnotGeometry
            args={[1.08, 0.26, 220, 44, 2, 3]}
          />

          <meshPhysicalMaterial
            color="#800f2f"
            metalness={0.35}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.1}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Champagne Gold Outer Ring */}
        <mesh
          ref={ringOneRef}
          rotation={[0.85, 0.35, 0]}
        >
          <torusGeometry args={[1.88, 0.022, 24, 140]} />

          <meshStandardMaterial
            color="#d4af77"
            metalness={0.94}
            roughness={0.16}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Rose Gold Inner Ring */}
        <mesh
          ref={ringTwoRef}
          rotation={[-0.65, -0.5, 0.4]}
        >
          <torusGeometry args={[1.56, 0.015, 20, 120]} />

          <meshStandardMaterial
            color="#eab5ae"
            metalness={0.85}
            roughness={0.22}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Gold Accent Spheres */}
        <mesh position={[1.86, 0.2, 0.2]}>
          <sphereGeometry args={[0.075, 24, 24]} />

          <meshStandardMaterial
            color="#d4af77"
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>

        <mesh position={[-1.52, -0.35, 0.45]}>
          <sphereGeometry args={[0.055, 24, 24]} />

          <meshStandardMaterial
            color="#fff0df"
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Floating Laptop Frame */}
      <group
        ref={deviceRef}
        position={[1.55, 0.72, 0.65]}
        rotation={[0.16, -0.45, -0.06]}
      >
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.62, 0.032]} />

          <meshStandardMaterial
            color="#241519"
            metalness={0.82}
            roughness={0.24}
          />
        </mesh>

        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.84, 0.54]} />

          <meshStandardMaterial
            color="#390b20"
            emissive="#800f2f"
            emissiveIntensity={0.35}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[0, 0, 0.017]}>
          <ringGeometry args={[0.11, 0.125, 32]} />

          <meshStandardMaterial
            color="#d4af77"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Floating Smartphone Frame */}
      <group
        ref={phoneRef}
        position={[-1.48, -0.82, 0.78]}
        rotation={[-0.12, 0.55, 0.14]}
      >
        <mesh castShadow>
          <boxGeometry args={[0.36, 0.68, 0.03]} />

          <meshStandardMaterial
            color="#d4af77"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[0.31, 0.62]} />

          <meshStandardMaterial
            color="#240614"
            emissive="#390b20"
            emissiveIntensity={0.5}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.12, 0.02]}>
          <planeGeometry args={[0.2, 0.04]} />

          <meshStandardMaterial
            color="#d4af77"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Champagne Dust Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>

        <pointsMaterial
          size={0.028}
          color="#d4af77"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/* Fallback for unsupported devices */
function HeroFallbackVisual() {
  return (
    <div className="svw-hero-fallback" aria-hidden="true">
      <div className="svw-fallback-orbit svw-fallback-orbit--outer" />

      <div className="svw-fallback-orbit svw-fallback-orbit--inner" />

      <div className="svw-fallback-core">
        <span>S</span>
      </div>
    </div>
  );
}

function HeroScene3D() {
  const containerRef = useRef(null);

  const [inView, setInView] = useState(true);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 768px)").matches
      : false
  );

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
      : false
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const onMobileChange = (e) =>
      setIsMobile(e.matches);

    const onMotionChange = (e) =>
      setReducedMotion(e.matches);

    mobileQuery.addEventListener(
      "change",
      onMobileChange
    );

    motionQuery.addEventListener(
      "change",
      onMotionChange
    );

    let observer;

    if (
      containerRef.current &&
      "IntersectionObserver" in window
    ) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );

      observer.observe(containerRef.current);
    }

    return () => {
      mobileQuery.removeEventListener(
        "change",
        onMobileChange
      );

      motionQuery.removeEventListener(
        "change",
        onMotionChange
      );

      observer?.disconnect();
    };
  }, []);

  const canRenderWebGL = useMemo(() => {
    if (typeof window === "undefined") return false;

    try {
      const canvas = document.createElement("canvas");

      return Boolean(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl"))
      );
    } catch {
      return false;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="svw-hero-canvas-wrap"
    >
      {!canRenderWebGL ? (
        <HeroFallbackVisual />
      ) : (
        <WebGLErrorBoundary
          fallback={<HeroFallbackVisual />}
        >
          <Canvas
            dpr={isMobile ? 1 : [1, 1.75]}
            camera={{
              position: [0, 0, 5.4],
              fov: 42,
            }}
            frameloop={
              inView && !reducedMotion
                ? "always"
                : "demand"
            }
            gl={{
              antialias: !isMobile,
              alpha: true,
              powerPreference: isMobile
                ? "default"
                : "high-performance",
            }}
          >
            <ambientLight
              intensity={0.45}
              color="#fff0df"
            />

            <directionalLight
              position={[4, 5, 4]}
              intensity={2.2}
              color="#fff0df"
            />

            <directionalLight
              position={[-4, -3, 2]}
              intensity={1.3}
              color="#d4af77"
            />

            <pointLight
              position={[0, 0, 3]}
              intensity={1.1}
              color="#eab5ae"
            />

            <Environment
              resolution={isMobile ? 128 : 256}
            >
              <group rotation={[-Math.PI / 3, 0, 1]}>
                <Lightformer
                  form="rect"
                  intensity={3.5}
                  color="#fff0df"
                  position={[0, 5, -5]}
                  scale={[8, 4, 1]}
                />

                <Lightformer
                  form="ring"
                  intensity={2.5}
                  color="#d4af77"
                  position={[-5, 2, 2]}
                  scale={4}
                />

                <Lightformer
                  form="rect"
                  intensity={2}
                  color="#eab5ae"
                  position={[5, -2, 3]}
                  scale={[5, 5, 1]}
                />
              </group>
            </Environment>

            <SculpturalCore
              reducedMotion={reducedMotion}
            />

            <ContactShadows
              position={[0, -2.15, 0]}
              opacity={0.45}
              scale={7}
              blur={2.4}
              far={4}
              color="#14020a"
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}

export default HeroScene3D;
