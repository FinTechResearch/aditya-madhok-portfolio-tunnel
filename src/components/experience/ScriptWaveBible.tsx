"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { COLORS } from "./tunnel-path";
import { SCRIPTWAVE } from "@/lib/content";
import { scrollState } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* 5 · ScriptWave — transcript streams flowing toward the model       */
/* ------------------------------------------------------------------ */
export function ScriptWaveStreams() {
  const group = useRef<THREE.Group>(null);
  const words = useMemo(() => [...SCRIPTWAVE.stages, "HOOK", "BODY", "CTA", "LLAMA 3.3", "TRANSCRIPT"], []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const lane = (i % 5) - 2;
      const speed = 1.2 + (i % 3) * 0.5;
      child.position.z = ((t * speed + i * 1.7) % 14) - 7;
      child.position.x = Math.sin(t * 0.4 + i) * 0.4 + lane * 1.9;
      child.position.y = Math.cos(t * 0.3 + i * 1.3) * 1.2;
      const m = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      if (m && "opacity" in m) m.opacity = 0.15 + Math.abs(Math.sin(t + i)) * 0.55;
    });
  });

  return (
    <group ref={group}>
      {words.map((w, i) => (
        <group key={i}>
          <Text fontSize={0.34} color={i % 2 ? COLORS.violet : COLORS.cyan} anchorX="center" letterSpacing={0.15} fillOpacity={0.8}>
            {w}
          </Text>
        </group>
      ))}
      <mesh>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshBasicMaterial color={COLORS.violet} wireframe transparent opacity={0.7} />
      </mesh>
      <pointLight color={COLORS.violet} intensity={20} distance={20} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 6 · Bible — warm light beams, calm                                 */
/* ------------------------------------------------------------------ */
export function LightBeams() {
  const group = useRef<THREE.Group>(null);
  const beams = useMemo(
    () => Array.from({ length: 7 }, (_, i) => ({ x: (i - 3) * 2.2, rot: (i - 3) * 0.12, s: 0.6 + ((i * 37) % 10) / 10 })),
    []
  );
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((c, i) => {
      const m = (c as THREE.Mesh).material as THREE.MeshBasicMaterial;
      if (m && "opacity" in m) m.opacity = 0.05 + Math.abs(Math.sin(t * 0.4 + i)) * 0.09;
    });
  });
  return (
    <group ref={group}>
      {beams.map((b, i) => (
        <mesh key={i} position={[b.x, 0, 0]} rotation={[0, 0, b.rot]}>
          <cylinderGeometry args={[0.06 * b.s, 0.02 * b.s, 16, 8, 1, true]} />
          <meshBasicMaterial color={COLORS.warm} transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
      <pointLight color={COLORS.warm} intensity={26} distance={26} />
    </group>
  );
}
