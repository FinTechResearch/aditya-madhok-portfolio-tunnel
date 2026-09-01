"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { COLORS } from "./tunnel-path";
import { scrollState } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* 9 · Future Vision — cosmic chamber                                 */
/* ------------------------------------------------------------------ */
export function CosmicChamber() {
  const stars = useRef<THREE.Points>(null);
  const shell = useRef<THREE.Mesh>(null);

  const starGeo = useMemo(() => {
    const N = 900;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 18 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 30;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((state, dt) => {
    if (stars.current) stars.current.rotation.y += dt * 0.01;
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.03;
      shell.current.rotation.x += dt * 0.012;
    }
  });

  return (
    <group>
      <points ref={stars} geometry={starGeo}>
        <pointsMaterial color={COLORS.white} size={0.14} transparent opacity={0.8} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <mesh ref={shell}>
        <icosahedronGeometry args={[13, 1]} />
        <meshBasicMaterial color={COLORS.violet} wireframe transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight color={COLORS.violet} intensity={60} distance={60} />
      <pointLight color={COLORS.cyan} intensity={40} distance={50} position={[8, -4, -10]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 10 · Contact — the glowing portal                                  */
/* ------------------------------------------------------------------ */
export function Portal() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    if (ring1.current) ring1.current.rotation.z = t * 0.2;
    if (ring2.current) ring2.current.rotation.z = -t * 0.14;
    if (core.current) {
      const s = 1 + Math.sin(t * 2) * 0.05 + Math.max(0, (scrollState.progress - 0.92) * 8);
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      <mesh ref={core}>
        <circleGeometry args={[2.6, 48]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
          fragmentShader={`uniform float uTime; varying vec2 vUv;
            void main(){
              float d = length(vUv - 0.5) * 2.0;
              float core = smoothstep(1.0, 0.0, d);
              float pulse = 0.85 + 0.15 * sin(uTime * 2.0);
              vec3 col = mix(vec3(0.0, 0.9, 1.0), vec3(0.55, 0.48, 1.0), vUv.y);
              gl_FragColor = vec4(col, pow(core, 2.2) * pulse * 0.9);
            }`}
        />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[3.4, 0.03, 8, 64]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.9} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[4.4, 0.02, 8, 64]} />
        <meshBasicMaterial color={COLORS.violet} transparent opacity={0.6} />
      </mesh>
      <pointLight color={COLORS.cyan} intensity={80} distance={50} />
    </group>
  );
}
