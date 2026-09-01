"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { TUNNEL_CURVE } from "./tunnel-path";
import { scrollState } from "@/lib/utils";

/**
 * Cinematic camera rig.
 * - travels along the spline with scroll
 * - subtle sway + roll
 * - mouse parallax
 * - velocity-based FOV (motion-blur feel)
 */
export default function CameraRig() {
  const pos = useRef(new THREE.Vector3(0, 0, 5));
  const look = useRef(new THREE.Vector3());
  const smoothMouse = useRef({ x: 0, y: 0 });

  useFrame((state, dt) => {
    const cam = state.camera;
    const t = scrollState.progress;

    const target = TUNNEL_CURVE.getPointAt(THREE.MathUtils.clamp(t, 0, 0.999));
    const ahead = TUNNEL_CURVE.getPointAt(THREE.MathUtils.clamp(t + 0.008, 0, 0.999));

    // ease position for weight
    const k = 1 - Math.pow(0.001, dt);
    pos.current.lerp(target, k);
    look.current.lerp(ahead, k);

    smoothMouse.current.x += (scrollState.mouseX - smoothMouse.current.x) * 0.04;
    smoothMouse.current.y += (scrollState.mouseY - smoothMouse.current.y) * 0.04;

    const time = state.clock.elapsedTime;
    const swayX = Math.sin(time * 0.4) * 0.35;
    const swayY = Math.cos(time * 0.3) * 0.3;

    cam.position.set(
      pos.current.x + swayX + smoothMouse.current.x * 0.9,
      pos.current.y + swayY - smoothMouse.current.y * 0.6,
      pos.current.z
    );
    cam.lookAt(look.current);

    // gentle roll, driven by tunnel curvature + time
    cam.rotateZ(Math.sin(time * 0.15) * 0.05 + smoothMouse.current.x * -0.03);

    // speed -> fov punch
    const persp = cam as THREE.PerspectiveCamera;
    const targetFov = 72 + Math.min(Math.abs(scrollState.velocity) * 0.35, 12);
    persp.fov += (targetFov - persp.fov) * 0.06;
    persp.updateProjectionMatrix();
  });

  return null;
}
