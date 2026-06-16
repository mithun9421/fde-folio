"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Wireframe globe — "deployed globally" without being literal. */
function Globe() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.12;
      ref.current.rotation.x += delta * 0.02;
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.6, 2]} />
      <meshBasicMaterial color="#4facfe" wireframe transparent opacity={0.35} />
    </mesh>
  );
}

export default function ContactAmbient() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }} aria-hidden>
      <Globe />
    </Canvas>
  );
}
