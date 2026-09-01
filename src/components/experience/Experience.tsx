"use client";

import { Suspense, useMemo, useState, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import Tunnel from "./Tunnel";
import CameraRig from "./CameraRig";
import Particles from "./Particles";
import EnergyLines from "./EnergyLines";
import { OrbitWords, ProjectMonoliths, FrequenzRing } from "./SetPieces";
import { ScriptWaveStreams, LightBeams } from "./ScriptWaveBible";
import { SkillsConstellation, MilestoneRings } from "./SkillsTimeline";
import { CosmicChamber, Portal } from "./ChamberPortal";
import { Gate } from "./SetPieces";
import { tunnelPoint } from "./tunnel-path";

/* --- error boundary: a GPU/driver crash must never blank the page --- */
class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function Effects({ heavy }: { heavy: boolean }) {
  const ca = useMemo(() => new THREE.Vector2(0.0006, 0.0009), []);
  if (!heavy) {
    return (
      <EffectComposer>
        <Bloom intensity={1.1} luminanceThreshold={0.15} luminanceSmoothing={0.6} mipmapBlur radius={0.7} />
        <Vignette darkness={0.75} offset={0.25} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer>
      <Bloom intensity={1.35} luminanceThreshold={0.12} luminanceSmoothing={0.55} mipmapBlur radius={0.75} />
      <ChromaticAberration offset={ca} radialModulation modulationOffset={0.4} blendFunction={BlendFunction.NORMAL} />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.35} />
      <Vignette darkness={0.8} offset={0.22} />
    </EffectComposer>
  );
}

function SceneContents({ lowPower }: { lowPower: boolean }) {
  return (
    <>
      <color attach="background" args={["#030308"]} />
      <fog attach="fog" args={["#030308", 12, 55]} />
      <ambientLight intensity={0.15} />

      <CameraRig />
      <Tunnel />
      <Particles count={lowPower ? 700 : 2200} />
      {!lowPower && <EnergyLines />}

      {/* 2 · Philosophy — words orbit the camera */}
      <Gate at={0.1} window={0.07}>
        <OrbitWords />
      </Gate>

      {/* 3 · Project corridor */}
      <ProjectMonoliths />

      {/* 4 · FREQUENZ */}
      <Gate at={0.4} window={0.06}>
        <FrequenzRing bars={lowPower ? 40 : 72} />
      </Gate>

      {/* 5 · ScriptWave */}
      <Gate at={0.5} window={0.06}>
        <ScriptWaveStreams />
      </Gate>

      {/* 6 · Bible */}
      <Gate at={0.6} window={0.06}>
        <LightBeams />
      </Gate>

      {/* 7 · Skills galaxy */}
      <Gate at={0.7} window={0.08}>
        <SkillsConstellation />
      </Gate>

      {/* 8 · Timeline rings */}
      <MilestoneRings />

      {/* 9 · Cosmic chamber */}
      <group position={tunnelPoint(0.9)}>
        <CosmicChamber />
      </group>

      {/* 10 · Portal at journey's end */}
      <group position={tunnelPoint(0.985)}>
        <Portal />
      </group>
    </>
  );
}

/**
 * Fixed full-screen WebGL layer. Lazy-loaded from the page and
 * mounted client-side only, so the HTML content is always crawlable.
 */
export default function Experience() {
  const [supported] = useState(webglAvailable);
  if (!supported) return null; // HTML portfolio remains fully usable

  return (
    <div className="canvas-fixed" aria-hidden>
      <GLBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ fov: 72, near: 0.1, far: 120, position: [0, 0, 5] }}
          gl={{
            antialias: false,
            powerPreference: "default",
            alpha: false,
            stencil: false,
          }}
          onCreated={({ gl }) => {
            // recover from a lost GPU context instead of staying black
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }}
          style={{ pointerEvents: "none" }}
        >
          <Suspense fallback={null}>
            <SceneContents lowPower={false} />
          </Suspense>
          <Suspense fallback={null}>
            <Effects heavy={true} />
          </Suspense>
        </Canvas>
      </GLBoundary>
    </div>
  );
}

