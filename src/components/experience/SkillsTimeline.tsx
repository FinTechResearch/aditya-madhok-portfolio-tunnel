"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { COLORS } from "./tunnel-path";
import { Gate } from "./SetPieces";
import { SKILLS, TIMELINE } from "@/lib/content";
import { scrollState } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* 7 · Skills Galaxy — orbiting nodes with dynamic connections        */
/* ------------------------------------------------------------------ */
export function SkillsConstellation() {
  const group = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const nodes = useMemo(() => {
    const arr: { pos: THREE.Vector3; label: string; color: string }[] = [];
    const n = SKILLS.length;
    SKILLS.forEach((label, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 4.6;
      arr.push({
        pos: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta) * 0.6,
          r * Math.cos(phi)
        ),
        label,
        color: i % 2 ? COLORS.violet : COLORS.cyan,
      });
    });
    return arr;
  }, []);

  const lineGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].pos.distanceTo(nodes[j].pos) < 4.4) {
          pts.push(nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z, nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts), 3));
    return g;
  }, [nodes]);

  useFrame((state, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.08;
    if (linesRef.current) {
      const m = linesRef.current.material as THREE.LineBasicMaterial;
      m.opacity = 0.14 + Math.sin(state.clock.elapsedTime * 1.2) * 0.05 + scrollState.mouseX * 0.04;
    }
  });

  return (
    <group ref={group}>
      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial color={COLORS.cyan} transparent opacity={0.15} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      {nodes.map((n, i) => (
        <group key={i} position={n.pos}>
          <mesh>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color={n.color} />
          </mesh>
          <Text position={[0, 0.4, 0]} fontSize={0.24} color={n.color} anchorX="center" letterSpacing={0.1}>
            {n.label}
          </Text>
        </group>
      ))}
      <pointLight color={COLORS.cyan} intensity={24} distance={28} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 8 · Timeline — milestone rings down the corridor                   */
/* ------------------------------------------------------------------ */
export function MilestoneRings() {
  return (
    <>
      {TIMELINE.map((m, i) => (
        <Gate key={m.era} at={0.72 + i * 0.05} window={0.05} vertical={i % 2 ? 2.6 : -2.6} lateral={i % 2 ? -2.4 : 2.4}>
          <group>
            <mesh>
              <torusGeometry args={[1.5, 0.025, 8, 48]} />
              <meshBasicMaterial color={i === TIMELINE.length - 1 ? COLORS.white : COLORS.violet} transparent opacity={0.8} />
            </mesh>
            <Text position={[0, 0.15, 0]} fontSize={0.4} color={COLORS.white} anchorX="center" letterSpacing={0.3}>
              {m.era}
            </Text>
            <Text position={[0, -0.5, 0]} fontSize={0.17} color="#9aa4b8" anchorX="center" maxWidth={3}>
              {m.note}
            </Text>
          </group>
        </Gate>
      ))}
    </>
  );
}
