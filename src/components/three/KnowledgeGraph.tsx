"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type NodeType = "asset" | "identity" | "vuln" | "control";

interface GraphNode {
  id: number;
  pos: THREE.Vector3;
  type: NodeType;
}

const TYPE_COLOR: Record<NodeType, string> = {
  asset: "#C8CCD0",      // brand silver
  identity: "#7C8CFF",   // info indigo
  vuln: "#F59E0B",       // warning amber
  control: "#10B981",    // success emerald
};

const THREAT_COLOR = "#FF3D43";

/**
 * Deterministic graph: ~48 nodes on a perturbed Fibonacci sphere,
 * each connected to its 2 nearest neighbors. A 4-hop attack path
 * is pre-selected via BFS from a seed node.
 */
function buildGraph() {
  const N = 48;
  const nodes: GraphNode[] = [];
  for (let i = 0; i < N; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
    const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
    const r = 3.6 + 0.45 * Math.sin(i * 7.13);
    nodes.push({
      id: i,
      pos: new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ),
      type: (["asset", "identity", "vuln", "control"] as const)[i % 4],
    });
  }

  const edges: { a: GraphNode; b: GraphNode }[] = [];
  const seen = new Set<string>();
  for (const a of nodes) {
    const k = nodes
      .filter((b) => b.id !== a.id)
      .map((b) => ({ b, d: a.pos.distanceTo(b.pos) }))
      .sort((x, y) => x.d - y.d)
      .slice(0, 2);
    for (const { b } of k) {
      const key = a.id < b.id ? `${a.id}-${b.id}` : `${b.id}-${a.id}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({ a, b });
      }
    }
  }

  // adjacency
  const adj = new Map<number, number[]>();
  for (const { a, b } of edges) {
    if (!adj.has(a.id)) adj.set(a.id, []);
    if (!adj.has(b.id)) adj.set(b.id, []);
    adj.get(a.id)!.push(b.id);
    adj.get(b.id)!.push(a.id);
  }

  // greedy attack chain — pick 4 hops avoiding revisits
  const path: number[] = [3];
  let current = 3;
  for (let step = 0; step < 4; step++) {
    const neighbors = adj.get(current) ?? [];
    const next = neighbors.find((n) => !path.includes(n));
    if (next === undefined) break;
    path.push(next);
    current = next;
  }

  return { nodes, edges, path };
}

function GraphScene() {
  const { nodes, edges, path } = useMemo(buildGraph, []);
  const groupRef = useRef<THREE.Group>(null);
  const probeRef = useRef<THREE.Mesh>(null);
  const probeGlowRef = useRef<THREE.Mesh>(null);
  const compromisedRefs = useRef<Array<THREE.Mesh | null>>([]);

  // Single LineSegments buffer for the cold edges
  const coldEdgeGeometry = useMemo(() => {
    const pathSet = new Set<string>();
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i];
      const b = path[i + 1];
      pathSet.add(a < b ? `${a}-${b}` : `${b}-${a}`);
    }

    const cold = edges.filter(({ a, b }) => {
      const k = a.id < b.id ? `${a.id}-${b.id}` : `${b.id}-${a.id}`;
      return !pathSet.has(k);
    });

    const positions = new Float32Array(cold.length * 6);
    cold.forEach(({ a, b }, i) => {
      positions[i * 6 + 0] = a.pos.x;
      positions[i * 6 + 1] = a.pos.y;
      positions[i * 6 + 2] = a.pos.z;
      positions[i * 6 + 3] = b.pos.x;
      positions[i * 6 + 4] = b.pos.y;
      positions[i * 6 + 5] = b.pos.z;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [edges, path]);

  const hotEdgeGeometry = useMemo(() => {
    const positions = new Float32Array((path.length - 1) * 6);
    for (let i = 0; i < path.length - 1; i++) {
      const a = nodes[path[i]].pos;
      const b = nodes[path[i + 1]].pos;
      positions[i * 6 + 0] = a.x;
      positions[i * 6 + 1] = a.y;
      positions[i * 6 + 2] = a.z;
      positions[i * 6 + 3] = b.x;
      positions[i * 6 + 4] = b.y;
      positions[i * 6 + 5] = b.z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [nodes, path]);

  useFrame(({ clock }, dt) => {
    const group = groupRef.current;
    if (group) {
      group.rotation.y += dt * 0.08;
      group.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.18;
    }

    // Attack probe travels along path — reset every cycle
    const cycle = 9;
    const progress = (clock.getElapsedTime() % cycle) / cycle;
    const segs = path.length - 1;
    const segIdx = Math.min(Math.floor(progress * segs), segs - 1);
    const segT = progress * segs - segIdx;

    if (probeRef.current && probeGlowRef.current && segIdx < segs) {
      const a = nodes[path[segIdx]].pos;
      const b = nodes[path[segIdx + 1]].pos;
      probeRef.current.position.lerpVectors(a, b, segT);
      probeGlowRef.current.position.copy(probeRef.current.position);
      const pulse = 1 + Math.sin(clock.getElapsedTime() * 9) * 0.08;
      probeRef.current.scale.setScalar(pulse);
      probeGlowRef.current.scale.setScalar(pulse * 2.4);
    }

    // Compromised nodes pulse
    compromisedRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const passed = i <= segIdx;
      const t = clock.getElapsedTime();
      const target = passed ? 1.7 + Math.sin(t * 4 + i * 1.3) * 0.2 : 1;
      mesh.scale.setScalar(target);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Cold edges — neutral, low opacity */}
      <lineSegments geometry={coldEdgeGeometry}>
        <lineBasicMaterial color="#2A2A3A" transparent opacity={0.45} />
      </lineSegments>

      {/* Hot edges — the attack path */}
      <lineSegments geometry={hotEdgeGeometry}>
        <lineBasicMaterial color={THREAT_COLOR} transparent opacity={0.85} />
      </lineSegments>

      {/* Nodes */}
      {nodes.map((n) => {
        const pathIdx = path.indexOf(n.id);
        const onPath = pathIdx >= 0;
        return (
          <mesh
            key={n.id}
            position={n.pos}
            ref={(r) => {
              if (onPath) compromisedRefs.current[pathIdx] = r;
            }}
          >
            <sphereGeometry args={[onPath ? 0.13 : 0.075, 14, 14]} />
            <meshBasicMaterial
              color={onPath ? THREAT_COLOR : TYPE_COLOR[n.type]}
              transparent
              opacity={onPath ? 1 : 0.85}
            />
          </mesh>
        );
      })}

      {/* Attack probe — bright red, with halo */}
      <mesh ref={probeGlowRef}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color={THREAT_COLOR} transparent opacity={0.18} />
      </mesh>
      <mesh ref={probeRef}>
        <sphereGeometry args={[0.13, 18, 18]} />
        <meshBasicMaterial color={THREAT_COLOR} />
      </mesh>
    </group>
  );
}

export default function KnowledgeGraph() {
  return (
    <Canvas
      camera={{ position: [0, 0, 11], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <GraphScene />
    </Canvas>
  );
}
