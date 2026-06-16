"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { skills, skillCategories } from "@/data/skills";
import type { SkillCategory } from "@/types";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGlowTexture(): THREE.Texture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.6)");
  gradient.addColorStop(0.6, "rgba(255,255,255,0.1)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface Node {
  id: string;
  name: string;
  category: SkillCategory;
  position: THREE.Vector3;
  radius: number;
  color: string;
}

function buildGraph() {
  const rand = mulberry32(42);
  const catIndex = new Map(skillCategories.map((c, i) => [c.id, i]));
  const catColor = new Map(skillCategories.map((c) => [c.id, c.color]));

  const nodes: Node[] = skills.map((skill) => {
    const ci = catIndex.get(skill.category)!;
    const phi = Math.acos(1 - (2 * (ci + 0.5)) / skillCategories.length);
    const theta = Math.PI * (1 + Math.sqrt(5)) * ci;
    const center = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.sin(theta),
    ).multiplyScalar(1.7);
    const jitter = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.6);
    return {
      id: skill.id,
      name: skill.name,
      category: skill.category,
      position: center.add(jitter),
      radius: 0.065 + skill.proficiency * 0.02,
      color: catColor.get(skill.category)!,
    };
  });

  const byId = new Map(nodes.map((n) => [n.id, n]));
  const edges: Array<[Node, Node]> = [];
  for (const skill of skills) {
    for (const rel of skill.relatedSkills) {
      if (skill.id < rel && byId.has(rel)) {
        edges.push([byId.get(skill.id)!, byId.get(rel)!]);
      }
    }
  }
  return { nodes, edges };
}

function Starfield() {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const rand = mulberry32(7);
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + rand() * 6;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.012;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.02} color="#4a6080" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function GlassNode({
  node,
  opacity,
  isHovered,
  glow,
  onOver,
  onOut,
}: {
  node: Node;
  opacity: number;
  isHovered: boolean;
  glow: THREE.Texture;
  onOver: () => void;
  onOut: () => void;
}) {
  const color = useMemo(() => new THREE.Color(node.color), [node.color]);
  const r = node.radius;

  return (
    <group position={node.position}>
      {/* Outer diffuse halo */}
      <sprite scale={[r * 7, r * 7, 1]}>
        <spriteMaterial
          map={glow}
          color={node.color}
          transparent
          opacity={opacity * (isHovered ? 0.7 : 0.22)}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      {/* Glass outer shell — event target */}
      <mesh onPointerOver={(e) => { e.stopPropagation(); onOver(); }} onPointerOut={onOut}>
        <sphereGeometry args={[r, 32, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.05}
          metalness={0.0}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={1}
          transparent
          opacity={opacity * (isHovered ? 0.55 : 0.28)}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Frosted inner sphere */}
      <mesh>
        <sphereGeometry args={[r * 0.62, 16, 16]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.35}
          metalness={0.0}
          emissive={color}
          emissiveIntensity={opacity * (isHovered ? 2.2 : 1.1)}
          transparent
          opacity={opacity * 0.65}
        />
      </mesh>

      {/* Bright core point */}
      <mesh>
        <sphereGeometry args={[r * 0.22, 8, 8]} />
        <meshBasicMaterial color={node.color} transparent opacity={opacity * 0.9} />
      </mesh>

      {isHovered && (
        <Html center distanceFactor={6} className="pointer-events-none">
          <span className="whitespace-nowrap rounded border border-wire bg-void/90 px-2 py-1 font-mono text-[10px] tracking-[0.15em] text-signal backdrop-blur-sm">
            {node.name.toUpperCase()}
          </span>
        </Html>
      )}
    </group>
  );
}

function Graph({ activeCategory }: { activeCategory: SkillCategory | null }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { nodes, edges } = useMemo(buildGraph, []);
  const glow = useMemo(makeGlowTexture, []);

  const connected = useMemo(() => {
    if (!hovered) return null;
    const set = new Set([hovered]);
    for (const [a, b] of edges) {
      if (a.id === hovered) set.add(b.id);
      if (b.id === hovered) set.add(a.id);
    }
    return set;
  }, [hovered, edges]);

  const edgeGeometry = useMemo(() => {
    const positions = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], i) => {
      positions.set([...a.position.toArray(), ...b.position.toArray()], i * 6);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [edges]);

  const hotEdgeGeometry = useMemo(() => {
    if (!hovered) return null;
    const hot = edges.filter(([a, b]) => a.id === hovered || b.id === hovered);
    if (hot.length === 0) return null;
    const positions = new Float32Array(hot.length * 6);
    hot.forEach(([a, b], i) => {
      positions.set([...a.position.toArray(), ...b.position.toArray()], i * 6);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [hovered, edges]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.07;
    const breath = 1 + Math.sin(state.clock.elapsedTime * 0.55) * 0.007;
    group.current.scale.setScalar(breath);
  });

  const nodeOpacity = (node: Node): number => {
    if (connected) return connected.has(node.id) ? 1 : 0.1;
    if (activeCategory) return node.category === activeCategory ? 1 : 0.1;
    return 1;
  };

  return (
    <>
      <Starfield />
      <group ref={group}>
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color="#1a2847" transparent opacity={0.4} />
        </lineSegments>
        {hotEdgeGeometry && (
          <lineSegments geometry={hotEdgeGeometry}>
            <lineBasicMaterial color="#4facfe" transparent opacity={0.9} />
          </lineSegments>
        )}
        {nodes.map((node) => (
          <GlassNode
            key={node.id}
            node={node}
            opacity={nodeOpacity(node)}
            isHovered={hovered === node.id}
            glow={glow}
            onOver={() => setHovered(node.id)}
            onOut={() => setHovered(null)}
          />
        ))}
      </group>
    </>
  );
}

export default function SkillConstellation({
  activeCategory,
}: {
  activeCategory: SkillCategory | null;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[4, 5, 4]} intensity={2.0} color="#4facfe" />
      <pointLight position={[-4, -3, -3]} intensity={1.0} color="#7b2fff" />
      <pointLight position={[0, -4, 3]} intensity={0.6} color="#00f2fe" />
      <Graph activeCategory={activeCategory} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </Canvas>
  );
}
