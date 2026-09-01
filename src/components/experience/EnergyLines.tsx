"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { TUNNEL_CURVE } from "./tunnel-path";
import { scrollState } from "@/lib/utils";

/**
 * Energy lines — thin glowing filaments that race down the tunnel walls,
 * like data travelling through a neural corridor.
 */
export default function EnergyLines({ lines = 14, segments = 160 }: { lines?: number; segments?: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(lines * segments * 3);
    const seeds = new Float32Array(lines);
    const v = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);

    for (let l = 0; l < lines; l++) {
      const angle = (l / lines) * Math.PI * 2 + Math.random() * 0.3;
      seeds[l] = Math.random();
      const radius = 6.2 + Math.random() * 0.7;
      for (let s = 0; s < segments; s++) {
        const t = s / (segments - 1);
        TUNNEL_CURVE.getPointAt(t, v);
        TUNNEL_CURVE.getTangentAt(t, tangent);
        normal.crossVectors(tangent, up).normalize();
        const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();
        const x = v.x + Math.cos(angle) * radius * normal.x + Math.sin(angle) * radius * binormal.x;
        const y = v.y + Math.cos(angle) * radius * normal.y + Math.sin(angle) * radius * binormal.y;
        const z = v.z + Math.cos(angle) * radius * normal.z + Math.sin(angle) * radius * binormal.z;
        const i = (l * segments + s) * 3;
        positions[i] = x;
        positions[i + 1] = y;
        positions[i + 2] = z;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return g;
  }, [lines, segments]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uProgress: { value: 0 } }), []);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uProgress.value = scrollState.progress;
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          attribute float aSeed;
          uniform float uTime;
          uniform float uProgress;
          varying float vGlow;
          varying float vSeed;
          void main() {
            vSeed = aSeed;
            // position index along the line from z ordering
            float along = (position.z + 1400.0) / 1400.0;
            // travelling pulse
            float pulse = fract(along * 2.0 - uTime * (0.15 + aSeed * 0.25) - aSeed * 7.0);
            vGlow = pow(pulse, 6.0);
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float d = -mv.z;
            vGlow *= smoothstep(70.0, 6.0, d) * smoothstep(0.5, 3.0, d);
            gl_Position = projectionMatrix * mv;
          }
        `}
        fragmentShader={/* glsl */ `
          varying float vGlow;
          varying float vSeed;
          void main() {
            vec3 col = mix(vec3(0.0, 0.9, 1.0), vec3(0.55, 0.48, 1.0), vSeed);
            gl_FragColor = vec4(col, vGlow * 0.85 + 0.02);
          }
        `}
      />
    </lineSegments>
  );
}
