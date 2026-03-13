"use client";

import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// --- Constants ---
const GLOBE_RADIUS = 2.5;
const CITY_COORDS: [number, number][] = [
  [40.71, -74.01], [51.51, -0.13], [35.68, 139.69], [19.08, 72.88],
  [-33.87, 151.21], [55.76, 37.62], [39.91, 116.39], [1.35, 103.82],
  [48.86, 2.35], [37.57, 127.0], [-23.55, -46.63], [34.05, -118.24],
  [25.2, 55.27], [30.04, 31.24], [49.28, -123.12], [52.52, 13.41],
  [-1.29, 36.82], [35.69, 51.39], [41.01, 28.98], [13.76, 100.5],
  [22.32, 114.17], [59.33, 18.07], [-34.6, -58.38],
];

// Simplified continent outlines: [lat, lon][]
const CONTINENTS: [number, number][][] = [
  // North America
  [[74,-170],[72,-55],[55,-55],[47,-52],[44,-63],[40,-70],[30,-82],[25,-82],[25,-90],[18,-90],[15,-87],[10,-84],[8,-77],[17,-100],[22,-105],[28,-115],[33,-117],[40,-124],[48,-125],[55,-132],[58,-138],[60,-148],[65,-168],[74,-170]],
  // South America
  [[12,-70],[12,-82],[8,-77],[5,-77],[2,-52],[-3,-42],[-8,-35],[-15,-40],[-23,-43],[-33,-52],[-46,-65],[-56,-69],[-55,-64],[-42,-62],[-28,-48],[-20,-40],[-10,-37],[-5,-35],[0,-50],[5,-60],[8,-62],[12,-70]],
  // Europe
  [[72,25],[70,42],[65,32],[60,30],[55,38],[50,40],[47,35],[43,28],[38,27],[36,-6],[38,-10],[44,-9],[44,0],[48,2],[49,7],[52,4],[55,8],[56,12],[58,10],[60,5],[62,5],[65,13],[68,16],[71,28],[72,25]],
  // Africa
  [[37,-10],[37,10],[33,30],[25,35],[18,40],[12,44],[5,42],[0,42],[-5,40],[-10,40],[-22,36],[-30,32],[-35,20],[-35,18],[-25,15],[-15,12],[0,10],[5,1],[5,-5],[8,-13],[15,-17],[20,-17],[25,-16],[33,-8],[37,-10]],
  // Asia
  [[72,40],[75,90],[72,130],[70,140],[65,142],[62,150],[58,140],[52,140],[46,143],[40,132],[35,127],[32,122],[25,120],[20,110],[10,107],[1,104],[-8,106],[0,100],[8,98],[15,100],[22,90],[25,68],[30,48],[35,35],[42,28],[42,40],[45,42],[50,52],[55,42],[58,32],[62,32],[65,40],[72,40]],
  // Australia
  [[-12,131],[-15,128],[-22,114],[-28,114],[-32,116],[-35,118],[-38,141],[-38,148],[-35,151],[-28,153],[-23,150],[-17,146],[-12,142],[-12,131]],
  // Greenland
  [[84,-35],[84,-18],[78,-15],[72,-20],[60,-44],[63,-52],[70,-55],[78,-60],[83,-45],[84,-35]],
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// --- Helper: draw continent path on canvas ---
function traceContinent(
  ctx: CanvasRenderingContext2D,
  continent: [number, number][],
  w: number,
  h: number
) {
  ctx.beginPath();
  for (let i = 0; i < continent.length; i++) {
    const [lat, lon] = continent[i];
    const x = ((lon + 180) / 360) * w;
    const y = ((90 - lat) / 180) * h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

// --- Generate Earth texture with modern dark styling ---
function generateEarthTexture(): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Fully transparent background (ocean handled by sphere shader)
  ctx.clearRect(0, 0, w, h);

  // --- Pass 1: Coastline outer glow (wide) ---
  ctx.save();
  ctx.shadowColor = "rgba(40, 160, 220, 0.7)";
  ctx.shadowBlur = 20;
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(40, 160, 220, 0.0)"; // invisible stroke, shadow does the work
  for (const continent of CONTINENTS) {
    traceContinent(ctx, continent, w, h);
    ctx.stroke();
  }
  // Second pass for stronger glow
  for (const continent of CONTINENTS) {
    traceContinent(ctx, continent, w, h);
    ctx.stroke();
  }
  ctx.restore();

  // --- Pass 2: Land fill — medium dark blue ---
  ctx.save();
  ctx.fillStyle = "rgba(12, 55, 95, 0.9)";
  for (const continent of CONTINENTS) {
    traceContinent(ctx, continent, w, h);
    ctx.fill();
  }
  ctx.restore();

  // --- Pass 3: Horizontal data-line pattern on land (clip to continents) ---
  ctx.save();
  // Create a clipping region of all continents
  ctx.beginPath();
  for (const continent of CONTINENTS) {
    for (let i = 0; i < continent.length; i++) {
      const [lat, lon] = continent[i];
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  ctx.clip();

  // Draw horizontal scan lines across land
  ctx.strokeStyle = "rgba(30, 120, 180, 0.3)";
  ctx.lineWidth = 0.5;
  for (let y = 0; y < h; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Scattered micro-dots for data texture
  ctx.fillStyle = "rgba(50, 170, 240, 0.2)";
  for (let i = 0; i < 8000; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();

  // --- Pass 4: Coastline bright edge ---
  ctx.save();
  ctx.shadowColor = "rgba(60, 200, 255, 0.6)";
  ctx.shadowBlur = 8;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(80, 200, 250, 0.8)";
  for (const continent of CONTINENTS) {
    traceContinent(ctx, continent, w, h);
    ctx.stroke();
  }
  ctx.restore();

  // --- Pass 5: Inner coastline highlight (thin, bright) ---
  ctx.save();
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = "rgba(140, 220, 255, 0.6)";
  for (const continent of CONTINENTS) {
    traceContinent(ctx, continent, w, h);
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

// --- Globe Shell Shader ---
const globeVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorldNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const globeFragmentShader = `
  uniform float uTime;
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorldNormal;

  void main() {
    float NdotV = max(dot(vNormal, vViewDir), 0.0);
    float fresnel = pow(1.0 - NdotV, 3.0);

    // Directional light from upper-right-front
    vec3 lightDir = normalize(vec3(0.6, 0.5, 0.8));
    float diffuse = max(dot(vWorldNormal, lightDir), 0.0);
    // Balanced 3D shading
    float lighting = 0.55 + 0.45 * diffuse;

    // Sample map texture
    vec4 mapColor = texture2D(uMap, vUv);

    // Scan line
    float scanPos = fract(uTime * 0.08);
    float scanDist = abs(vUv.y - scanPos);
    float scan = smoothstep(0.025, 0.0, scanDist) * 0.18;

    // Grid on ocean
    float latLine = smoothstep(0.005, 0.0, abs(fract(vUv.y * 9.0) - 0.5) - 0.495);
    float lonLine = smoothstep(0.005, 0.0, abs(fract(vUv.x * 18.0) - 0.5) - 0.495);
    float grid = max(latLine, lonLine) * 0.14;

    // Ocean: visible teal, properly lit
    vec3 oceanColor = vec3(0.03, 0.10, 0.18);
    oceanColor += vec3(0.0, 0.30, 0.42) * grid;
    oceanColor *= lighting;
    float oceanAlpha = 0.85;

    // Land: from texture, lit and boosted
    vec3 landColor = mapColor.rgb * lighting * 1.6;
    float landAlpha = mapColor.a;

    // Compose: blend land over ocean
    vec3 color = mix(oceanColor, landColor, landAlpha);
    float alpha = mix(oceanAlpha, max(oceanAlpha, landAlpha), landAlpha);

    // Fresnel rim — bright cyan edge glow
    vec3 rimColor = vec3(0.08, 0.42, 0.65);
    color = mix(color, rimColor, fresnel * 0.85);
    alpha = max(alpha, fresnel * 0.75);

    // Scan line additive
    color += vec3(0.0, 0.4, 0.6) * scan;
    alpha += scan * 0.5;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.95));
  }
`;

function GlobeShell({ segments }: { segments: number }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const { texture, uniforms } = useMemo(() => {
    const tex = generateEarthTexture();
    return {
      texture: tex,
      uniforms: {
        uTime: { value: 0 },
        uMap: { value: tex },
      },
    };
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS, segments, segments]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={globeVertexShader}
        fragmentShader={globeFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.FrontSide}
        depthWrite={false}
      />
    </mesh>
  );
}

// --- Atmosphere Glow ---
const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float NdotV = max(dot(vNormal, vViewDir), 0.0);
    float fresnel = pow(NdotV, 2.5);
    vec3 glowColor = vec3(0.06, 0.35, 0.55);
    float alpha = fresnel * 0.5;
    gl_FragColor = vec4(glowColor, alpha);
  }
`;

function AtmosphereGlow({ segments }: { segments: number }) {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 1.12, segments, segments]} />
      <shaderMaterial
        vertexShader={atmosphereVertexShader}
        fragmentShader={atmosphereFragmentShader}
        transparent
        side={THREE.BackSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// --- City Nodes ---
function CityNodes({ pointSize }: { pointSize: number }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(CITY_COORDS.length * 3);
    CITY_COORDS.forEach(([lat, lon], i) => {
      const v = latLonToVec3(lat, lon, GLOBE_RADIUS * 1.005);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    });
    return pos;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={pointSize}
        color="#40c0e0"
        sizeAttenuation
        transparent
        opacity={0.9}
        depthWrite={false}
      />
    </points>
  );
}

// --- Attack Arcs ---
interface ArcData {
  curve: THREE.QuadraticBezierCurve3;
  line: THREE.Line;
  head: THREE.Mesh;
  progress: number;
  lifetime: number;
  age: number;
  totalPoints: number;
  phase: "draw" | "fade";
}

function AttackArcs({
  maxArcs,
  arcPoints,
  spawnMin,
  spawnMax,
}: {
  maxArcs: number;
  arcPoints: number;
  spawnMin: number;
  spawnMax: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const arcsRef = useRef<ArcData[]>([]);
  const spawnTimerRef = useRef(0);
  const nextSpawnRef = useRef(0.3);

  const headGeo = useMemo(() => new THREE.SphereGeometry(0.03, 8, 8), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const group = groupRef.current;
    const arcs = arcsRef.current;

    spawnTimerRef.current += delta;
    if (spawnTimerRef.current >= nextSpawnRef.current && arcs.length < maxArcs) {
      spawnTimerRef.current = 0;
      nextSpawnRef.current = spawnMin + Math.random() * (spawnMax - spawnMin);

      const srcIdx = Math.floor(Math.random() * CITY_COORDS.length);
      let tgtIdx = srcIdx;
      while (tgtIdx === srcIdx)
        tgtIdx = Math.floor(Math.random() * CITY_COORDS.length);

      const src = latLonToVec3(CITY_COORDS[srcIdx][0], CITY_COORDS[srcIdx][1], GLOBE_RADIUS * 1.005);
      const tgt = latLonToVec3(CITY_COORDS[tgtIdx][0], CITY_COORDS[tgtIdx][1], GLOBE_RADIUS * 1.005);

      const dist = src.distanceTo(tgt);
      const normDist = Math.min(dist / (GLOBE_RADIUS * 2), 1);
      const arcHeight = GLOBE_RADIUS * (0.15 + normDist * 0.45);

      const mid = new THREE.Vector3()
        .addVectors(src, tgt)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + arcHeight);

      const curve = new THREE.QuadraticBezierCurve3(src, mid, tgt);
      const pts = curve.getPoints(arcPoints);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      geometry.setDrawRange(0, 0);

      const isRed = Math.random() < 0.6;
      const color = isRed
        ? new THREE.Color(0.85, 0.2, 0.15)
        : new THREE.Color(0.9, 0.65, 0.1);

      const lineMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      });
      const line = new THREE.Line(geometry, lineMat);

      const headMat = new THREE.MeshBasicMaterial({
        color: isRed ? new THREE.Color(1.0, 0.4, 0.3) : new THREE.Color(1.0, 0.8, 0.3),
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.copy(src);

      group.add(line);
      group.add(head);

      arcs.push({
        curve, line, head,
        progress: 0,
        lifetime: 2.5 + Math.random() * 1.5,
        age: 0,
        totalPoints: arcPoints + 1,
        phase: "draw",
      });
    }

    const toRemove: number[] = [];
    for (let i = 0; i < arcs.length; i++) {
      const arc = arcs[i];
      arc.age += delta;

      if (arc.phase === "draw") {
        arc.progress = Math.min(arc.age / (arc.lifetime * 0.55), 1);
        arc.line.geometry.setDrawRange(0, Math.floor(arc.progress * arc.totalPoints));
        arc.head.position.copy(arc.curve.getPoint(arc.progress));

        if (arc.progress >= 1) {
          arc.phase = "fade";
          arc.head.visible = false;
        }
      } else {
        const fadeT = (arc.age - arc.lifetime * 0.55) / (arc.lifetime * 0.45);
        (arc.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, 0.7 * (1 - fadeT));
        if (arc.age >= arc.lifetime) toRemove.push(i);
      }
    }

    for (let i = toRemove.length - 1; i >= 0; i--) {
      const idx = toRemove[i];
      const arc = arcs[idx];
      group.remove(arc.line);
      group.remove(arc.head);
      arc.line.geometry.dispose();
      (arc.line.material as THREE.Material).dispose();
      (arc.head.material as THREE.Material).dispose();
      arcs.splice(idx, 1);
    }
  });

  return <group ref={groupRef} />;
}

// --- Ambient Particles ---
function AmbientParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#00d0e0"
        transparent
        opacity={0.25}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// --- Scene ---
function Scene({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const segments = isMobile ? 32 : 64;
  const atmosphereSegments = isMobile ? 24 : 32;
  const maxArcs = isMobile ? 5 : 10;
  const arcPoints = isMobile ? 30 : 50;
  const ambientCount = isMobile ? 150 : 400;
  const pointSize = isMobile ? 0.04 : 0.05;
  const spawnMin = isMobile ? 1.5 : 0.8;
  const spawnMax = isMobile ? 3.0 : 2.0;

  const offsetX = isMobile ? 0 : Math.min(2.5, viewport.width * 0.22);
  const offsetY = isMobile ? 0.5 : 0;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[offsetX, offsetY, 0]}
      rotation={[0.3, 0, 0.1]}
    >
      <GlobeShell segments={segments} />
      <AtmosphereGlow segments={atmosphereSegments} />
      <CityNodes pointSize={pointSize} />
      <AttackArcs
        maxArcs={maxArcs}
        arcPoints={arcPoints}
        spawnMin={spawnMin}
        spawnMax={spawnMax}
      />
      <AmbientParticles count={ambientCount} />
    </group>
  );
}

// --- Main Export ---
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
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      style={{ background: "transparent" }}
    >
      <Scene isMobile={isMobile} />
    </Canvas>
  );
}
