"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { tunnelFrame, COLORS } from "./tunnel-path";
import { PROJECTS } from "@/lib/content";
import { scrollState } from "@/lib/utils";
import { sound } from "@/lib/sound";

/* ------------------------------------------------------------------ */
/* Gate: places a group on the curve, fades/activates it in a window  */
/* ------------------------------------------------------------------ */
export function Gate({
  at,
  window = 0.09,
  lateral = 0,
  vertical = 0,
  children,
}: {
  at: number;
  window?: number;
  lateral?: number;
  vertical?: number;
  children: React.ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const frame = useMemo(() => tunnelFrame(at), [at]);

  useFrame(() => {
    if (!group.current) return;
    const d = Math.abs(scrollState.progress - at);
    group.current.visible = d < window * 1.6;
    const near = THREE.MathUtils.clamp(1 - d / window, 0, 1);
    group.current.scale.setScalar(0.4 + near * 0.6);
  });

  const side = frame.normal.clone().multiplyScalar(lateral).add(frame.binormal.clone().multiplyScalar(vertical));

  return (
    <group
      ref={group}
      position={frame.pos.clone().add(side)}
      quaternion={new THREE.Quaternion().setFromRotationMatrix(
        new THREE.Matrix4().lookAt(frame.pos, frame.pos.clone().add(frame.tangent), new THREE.Vector3(0, 1, 0))
      )}
    >
      {children}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* 2 · Orbit words — NOTICE / BUILD / SHIP                            */
/* ------------------------------------------------------------------ */
export function OrbitWords() {
  const group = useRef<THREE.Group>(null);
  const words = useMemo(
    () => [
      { text: "NOTICE", color: COLORS.cyan, r: 4.5, speed: 0.25, phase: 0 },
      { text: "BUILD", color: COLORS.violet, r: 5.5, speed: -0.18, phase: 2.1 },
      { text: "SHIP", color: COLORS.white, r: 3.6, speed: 0.32, phase: 4.2 },
    ],
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      if (i >= words.length) return;
      const w = words[i];
      child.position.set(
        Math.cos(t * w.speed + w.phase) * w.r,
        Math.sin(t * w.speed * 0.7 + w.phase) * 1.8,
        Math.sin(t * w.speed + w.phase) * w.r
      );
      child.lookAt(0, 0, 0);
    });
  });

  return (
    <group ref={group}>
      {words.map((w) => (
        <group key={w.text}>
          <Text fontSize={1.1} color={w.color} anchorX="center" anchorY="middle" letterSpacing={0.3}>
            {w.text}
          </Text>
        </group>
      ))}
      <pointLight color={COLORS.cyan} intensity={30} distance={30} />
      <mesh>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial color={COLORS.cyan} />
      </mesh>
    </group>
  );
}

function Monolith({ title, subtitle, meta, accent }: { title: string; subtitle: string; meta: string; accent: string }) {
  const ref = useRef<THREE.Group>(null);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 7, 0.35)), []);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
    const m = ref.current.children[2] as THREE.Mesh;
    if (m && (m.material as THREE.ShaderMaterial).uniforms) {
      (m.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.elapsedTime;
    }
  });
  return (
    <group ref={ref}>
      <mesh>
        <boxGeometry args={[3.4, 7, 0.35]} />
        <meshBasicMaterial color="#060b16" transparent opacity={0.75} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={accent} transparent opacity={0.9} />
      </lineSegments>
      <mesh position={[0, 0, 0.19]}>
        <planeGeometry args={[3.1, 6.7]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{ uTime: { value: 0 }, uColor: { value: new THREE.Color(accent) } }}
          vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
          fragmentShader={`uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
            void main(){
              float scan = pow(fract(vUv.y * 3.0 - uTime * 0.3), 8.0);
              float edge = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x)
                         * smoothstep(0.0, 0.03, vUv.y) * smoothstep(1.0, 0.97, vUv.y);
              gl_FragColor = vec4(uColor, (scan * 0.5 + 0.05) * edge);
            }`}
        />
      </mesh>
      <Text position={[0, 3.9, 0]} fontSize={0.55} color={COLORS.white} letterSpacing={0.25} anchorX="center">
        {title}
      </Text>
      <Text position={[0, 3.25, 0]} fontSize={0.28} color={accent} letterSpacing={0.1} anchorX="center">
        {subtitle}
      </Text>
      <Text position={[0, -3.9, 0]} fontSize={0.24} color={accent} letterSpacing={0.2} anchorX="center">
        {meta}
      </Text>
      <pointLight color={accent} intensity={14} distance={16} />
    </group>
  );
}

export function ProjectMonoliths() {
  return (
    <>
      {PROJECTS.map((p, i) => (
        <Gate key={p.id} at={0.22 + i * 0.07} lateral={i % 2 === 0 ? -3.2 : 3.2} vertical={0.4}>
          <Monolith
            title={p.title}
            subtitle={p.subtitle}
            meta={`${p.index} / ${p.meta[1]}`}
            accent={i % 2 === 0 ? COLORS.cyan : COLORS.violet}
          />
        </Gate>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · FREQUENZ — audio-reactive frequency ring                       */
/* ------------------------------------------------------------------ */
export function FrequenzRing({ bars = 72 }: { bars?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const phases = useMemo(() => Array.from({ length: bars }, () => Math.random() * Math.PI * 2), [bars]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    // when sound is on, the analyser's real energy replaces the simulated wave
    const real = sound.getLevel();
    for (let i = 0; i < bars; i++) {
      const a = (i / bars) * Math.PI * 2;
      const simulated =
        (Math.sin(t * 2.1 + phases[i]) * 0.4 +
          Math.sin(t * 3.7 + i * 0.4) * 0.3 +
          Math.sin(t * 7.3 + i * 0.13) * 0.3) *
          0.5 +
        0.7;
      const level = real > 0 ? real * (0.6 + 0.8 * simulated) : simulated;
      const h = Math.max(0.15, level * 2.4);
      dummy.position.set(Math.cos(a) * 4.2, 0, Math.sin(a) * 4.2);
      dummy.rotation.set(0, -a, 0);
      dummy.scale.set(0.16, h, 0.16);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bars]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.85} />
    </instancedMesh>
  );
}
