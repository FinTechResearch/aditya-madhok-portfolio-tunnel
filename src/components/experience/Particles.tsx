"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { TUNNEL_CURVE } from "./tunnel-path";
import { scrollState } from "@/lib/utils";

/** Drifting dust field distributed along the whole tunnel spline. */
export default function Particles({ count = 2200 }: { count?: number }) {

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      TUNNEL_CURVE.getPointAt(t, v);
      const a = Math.random() * Math.PI * 2;
      const r = 1.5 + Math.random() * 5.5;
      positions[i * 3] = v.x + Math.cos(a) * r;
      positions[i * 3 + 1] = v.y + Math.sin(a) * r;
      positions[i * 3 + 2] = v.z;
      seeds[i] = Math.random() * 100;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return g;
  }, [count]);

  const shader = useMemo(
    () => ({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        attribute float aSeed;
        uniform float uTime;
        uniform float uProgress;
        varying float vFade;
        varying float vSeed;
        void main() {
          vSeed = aSeed;
          vec3 p = position;
          // drift sideways + toward the camera
          p.x += sin(uTime * 0.3 + aSeed) * 0.6;
          p.y += cos(uTime * 0.24 + aSeed * 1.7) * 0.6;
          float z = mod(p.z + uTime * 6.0 + 20000.0 - uProgress * 1400.0, 1400.0) - 1400.0 + uProgress * 1400.0;
          p.z = -abs(z);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float d = -mv.z;
          vFade = smoothstep(60.0, 8.0, d) * smoothstep(0.0, 2.0, d);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (1.2 + fract(aSeed) * 2.2) * (30.0 / max(d, 1.0));
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vFade;
        varying float vSeed;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float a = smoothstep(0.5, 0.0, length(c));
          vec3 cyan = vec3(0.0, 0.9, 1.0);
          vec3 violet = vec3(0.55, 0.48, 1.0);
          vec3 col = mix(cyan, violet, fract(vSeed * 0.37));
          gl_FragColor = vec4(col, a * vFade * 0.75);
        }
      `,
      uniforms: { uTime: { value: 0 }, uProgress: { value: 0 } },
    }),
    []
  );

  useFrame((state) => {
    shader.uniforms.uTime.value = state.clock.elapsedTime;
    shader.uniforms.uProgress.value = scrollState.progress;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial {...shader} />
    </points>
  );
}
