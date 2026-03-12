"use client";

import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SphereWireframe() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[3, 2]} />
      <meshBasicMaterial
        color="#00f0ff"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  );
}

function SphereParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const [threatIndex, setThreatIndex] = useState(-1);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 3;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      // Default: cyan
      col[i * 3] = 0;
      col[i * 3 + 1] = 0.94;
      col[i * 3 + 2] = 1;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatIndex(Math.floor(Math.random() * count));
      // Reset after 1.5s
      setTimeout(() => setThreatIndex(-1), 1500);
    }, 3000);
    return () => clearInterval(interval);
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.15;
      pointsRef.current.rotation.x += delta * 0.05;

      const colAttr = pointsRef.current.geometry.getAttribute("color");
      if (colAttr) {
        const colArray = colAttr.array as Float32Array;
        for (let i = 0; i < count; i++) {
          if (i === threatIndex) {
            // Red for threat
            colArray[i * 3] = 0.94;
            colArray[i * 3 + 1] = 0.27;
            colArray[i * 3 + 2] = 0.27;
          } else {
            // Cyan default
            colArray[i * 3] = 0;
            colArray[i * 3 + 1] = 0.94;
            colArray[i * 3 + 2] = 1;
          }
        }
        colAttr.needsUpdate = true;
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

function AmbientParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00f0ff"
        transparent
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

function PulseRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScale(1);
      setOpacity(0.6);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useFrame((_, delta) => {
    if (scale < 2.5) {
      setScale((s) => s + delta * 1.5);
      setOpacity((o) => Math.max(0, o - delta * 0.5));
    }
    if (ringRef.current) {
      ringRef.current.scale.setScalar(scale);
      ringRef.current.rotation.y += delta * 0.15;
      ringRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[3, 0.01, 8, 64]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={opacity} />
    </mesh>
  );
}

function Scene({ isMobile }: { isMobile: boolean }) {
  const particleCount = isMobile ? 100 : 200;
  const ambientCount = isMobile ? 200 : 500;

  return (
    <>
      <SphereWireframe />
      <SphereParticles count={particleCount} />
      <AmbientParticles count={ambientCount} />
      <PulseRing />
    </>
  );
}

export default function ThreatSphere() {
  const [isMobile, setIsMobile] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  const checkCapabilities = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    setHasWebGL(!!gl);
  }, []);

  useEffect(() => {
    checkCapabilities();
  }, [checkCapabilities]);

  if (!hasWebGL) {
    return <div className="hero-fallback h-full w-full" />;
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <Scene isMobile={isMobile} />
    </Canvas>
  );
}
