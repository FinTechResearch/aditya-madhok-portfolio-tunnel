"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { TUNNEL_CURVE } from "./tunnel-path";
import { scrollState } from "@/lib/utils";

const vert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uProgress;
  uniform float uCalm;      // 0 = electric, 1 = peaceful (bible chapter)
  uniform float uOpen;      // near the end the walls fade away

  float line(float v, float w) {
    float f = abs(fract(v) - 0.5);
    return smoothstep(w, 0.0, f);
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    float along = vUv.x;            // 0..1 along tunnel length
    float around = vUv.y;           // 0..1 around circumference

    // distance from camera (in normalized tunnel units)
    float d = along - uProgress;

    // ---- energy rings travelling forward
    float ringSpeed = mix(2.0, 0.6, uCalm);
    float rings = line(fract(along * 90.0 - uTime * ringSpeed - uProgress * 90.0), 0.06);
    // ---- longitudinal rails
    float rails = line(fract(around * 18.0), 0.03);
    // ---- data pulses racing along rails
    float pulses = pow(fract(around * 6.0 - uTime * 0.35 + along * 8.0), 24.0);

    // ---- panel seams
    float seam = line(fract(along * 24.0), 0.015) * 0.4;

    vec3 cyan = vec3(0.0, 0.898, 1.0);
    vec3 violet = vec3(0.545, 0.482, 1.0);
    vec3 warm = vec3(1.0, 0.914, 0.77);
    vec3 base = mix(vec3(0.008, 0.014, 0.03), vec3(0.02, 0.026, 0.05), hash(floor(vec2(along * 300.0, around * 40.0))));

    float accentMix = sin(around * 6.283 + along * 40.0 + uTime * 0.1) * 0.5 + 0.5;
    vec3 accent = mix(cyan, violet, accentMix);
    accent = mix(accent, warm, uCalm);

    float intensity = mix(0.9, 0.35, uCalm);
    vec3 col = base
      + accent * rails * 0.12 * intensity
      + accent * rings * intensity
      + accent * pulses * 0.8
      + vec3(0.5, 0.75, 1.0) * seam * 0.25;

    // faint wall illumination so the tube always reads as a structure
    col += accent * (0.05 + 0.05 * rings) * intensity;

    // ---- depth fog to absolute void
    float fog = smoothstep(0.0, 0.045, d) * (1.0 - smoothstep(0.02, 0.14, d));
    // behind camera also fades
    fog *= smoothstep(-0.008, 0.004, d);
    fog = max(fog, smoothstep(0.02, 0.0, abs(d)) * 0.6);

    // chamber opening
    fog *= 1.0 - smoothstep(0.86, 0.97, uProgress) * smoothstep(0.2, 0.9, along - uProgress + 0.1);

    // slow rotation of the whole wall pattern
    col *= 1.0;

    gl_FragColor = vec4(col, fog * (1.0 - uOpen * 0.5));
  }
`;

export default function Tunnel() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(
    () => new THREE.TubeGeometry(TUNNEL_CURVE, 900, 7, 28, false),
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uCalm: { value: 0 },
      uOpen: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    const p = scrollState.progress;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uProgress.value = p;
    // peaceful chapter (bible ~0.6) eases wall energy down
    const calm = THREE.MathUtils.clamp(1 - Math.abs(p - 0.6) / 0.06, 0, 1);
    uniforms.uCalm.value = THREE.MathUtils.lerp(uniforms.uCalm.value, calm, 0.05);
    uniforms.uOpen.value = THREE.MathUtils.clamp((p - 0.88) / 0.1, 0, 1);
  });

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
