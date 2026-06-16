"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll-state";
import { clamp, lerp } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * THE SIGNATURE ELEMENT.
 * Ping-pong dye-advection fluid running at half resolution behind all
 * content. Bioluminescent at rest (~8% presence); mouse velocity and
 * scroll speed inject glowing dye that erupts, swirls, and dissipates.
 * Mobile / coarse pointer / reduced motion get a CSS nebula fallback.
 */

const SIM_FRAG = /* glsl */ `
  uniform sampler2D uPrev;
  uniform vec2 uMouse;
  uniform vec2 uPrevMouse;
  uniform float uVelocity;
  uniform float uTime;
  uniform float uAspect;
  varying vec2 vUv;

  // Distance from point p to segment a-b (lets fast flicks paint a streak, not dots)
  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.06;

    // Procedural curl-ish flow field advects the dye
    vec2 flow = vec2(
      sin(uv.y * 6.0 + t * 2.0) + sin(uv.y * 13.0 - t * 3.1) * 0.5,
      cos(uv.x * 5.0 - t * 1.7) + cos(uv.x * 11.0 + t * 2.3) * 0.5
    ) * 0.0014;

    vec4 prev = texture2D(uPrev, uv - flow);

    // Inject dye along the mouse segment, scaled by velocity
    vec2 p = uv;
    vec2 m = uMouse;
    vec2 pm = uPrevMouse;
    p.x *= uAspect; m.x *= uAspect; pm.x *= uAspect;
    float d = segDist(p, pm, m);
    float splat = exp(-d * d * 900.0) * clamp(uVelocity * 6.0, 0.0, 1.4);
    prev.r += splat;

    // Dissipation — the eruption always fades back to near-silence
    prev.r *= 0.972;

    gl_FragColor = vec4(clamp(prev.r, 0.0, 1.5), 0.0, 0.0, 1.0);
  }
`;

const DISPLAY_FRAG = /* glsl */ `
  uniform sampler2D uDye;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float dye = texture2D(uDye, vUv).r;

    // Faint ambient nebula so the void is never empty
    float t = uTime * 0.02;
    float neb = 0.0;
    neb += smoothstep(0.7, 0.0, distance(vUv, vec2(0.3 + sin(t) * 0.05, 0.75))) * 0.5;
    neb += smoothstep(0.6, 0.0, distance(vUv, vec2(0.78, 0.3 + cos(t * 1.3) * 0.05))) * 0.4;

    vec3 nebCol = mix(uColorA, uColorC, 0.4);
    vec3 dyeCol = mix(uColorA, uColorB, smoothstep(0.0, 0.9, dye));
    vec3 col = nebCol * neb + dyeCol * dye;

    float alpha = clamp(neb * 0.09 + dye * 0.3, 0.0, 0.32);
    gl_FragColor = vec4(col, alpha);
  }
`;

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function FluidSim() {
  const { gl, size, viewport } = useThree();
  const displayMat = useRef<THREE.ShaderMaterial>(null);

  const sim = useMemo(() => {
    const w = Math.max(2, Math.floor(size.width / 2));
    const h = Math.max(2, Math.floor(size.height / 2));
    const opts: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
    };
    const read = new THREE.WebGLRenderTarget(w, h, opts);
    const write = new THREE.WebGLRenderTarget(w, h, opts);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: SIM_FRAG,
      uniforms: {
        uPrev: { value: read.texture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uVelocity: { value: 0 },
        uTime: { value: 0 },
        uAspect: { value: size.width / size.height },
      },
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);
    return { read, write, scene, camera, material, quad };
  }, [size.width, size.height]);

  useEffect(() => {
    return () => {
      sim.read.dispose();
      sim.write.dispose();
      sim.quad.geometry.dispose();
      sim.material.dispose();
    };
  }, [sim]);

  const mouse = useRef({ x: 0.5, y: 0.5, px: 0.5, py: 0.5, speed: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const m = mouse.current;
      const nx = e.clientX / window.innerWidth;
      const ny = 1 - e.clientY / window.innerHeight;
      m.speed = Math.min(Math.hypot(nx - m.x, ny - m.y) * 30, 3);
      m.x = nx;
      m.y = ny;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    const m = mouse.current;
    const u = sim.material.uniforms;

    const scrollBoost = clamp(Math.abs(scrollState.velocity) * 0.02, 0, 0.6);
    u.uVelocity.value = lerp(u.uVelocity.value as number, m.speed + scrollBoost, 0.2);
    m.speed *= 0.82;

    (u.uPrevMouse.value as THREE.Vector2).set(m.px, m.py);
    (u.uMouse.value as THREE.Vector2).set(m.x, m.y);
    m.px = m.x;
    m.py = m.y;

    u.uTime.value = state.clock.elapsedTime;
    u.uPrev.value = sim.read.texture;

    gl.setRenderTarget(sim.write);
    gl.render(sim.scene, sim.camera);
    gl.setRenderTarget(null);

    // swap ping-pong buffers
    const tmp = sim.read;
    sim.read = sim.write;
    sim.write = tmp;

    if (displayMat.current) {
      displayMat.current.uniforms.uDye.value = sim.read.texture;
      displayMat.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  const displayUniforms = useMemo(
    () => ({
      uDye: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#0a1628") },
      uColorB: { value: new THREE.Color("#4facfe") },
      uColorC: { value: new THREE.Color("#7b2fff") },
    }),
    [],
  );

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry />
      <shaderMaterial
        ref={displayMat}
        vertexShader={VERT}
        fragmentShader={DISPLAY_FRAG}
        uniforms={displayUniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export default function FluidBackground() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    setEnabled(fine && wide && !prefersReducedMotion());
  }, []);

  if (!enabled) {
    return <div aria-hidden className="nebula-fallback fixed inset-0 z-[-1]" />;
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[-1]">
      <Canvas
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <FluidSim />
      </Canvas>
    </div>
  );
}
