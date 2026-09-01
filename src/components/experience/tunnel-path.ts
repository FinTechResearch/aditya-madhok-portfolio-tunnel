import * as THREE from "three";

/**
 * The single source of truth for the tunnel geometry.
 * Every set piece, the camera rig and the tube mesh sample this curve.
 */
export const TUNNEL_LENGTH = 1400;

function buildPoints(): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const N = 36;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const z = -t * TUNNEL_LENGTH;
    // subtle organic bends — the tunnel is never straight
    const x = Math.sin(t * Math.PI * 3.1) * 26 + Math.sin(t * Math.PI * 7.7) * 9;
    const y = Math.cos(t * Math.PI * 2.4) * 22 + Math.sin(t * Math.PI * 5.3) * 7;
    // the tunnel opens into a chamber near the end (t > 0.9)
    const open = t > 0.88 ? (t - 0.88) * 900 : 0;
    pts.push(new THREE.Vector3(x * (1 + open * 0.004), y * (1 + open * 0.004), z));
  }
  return pts;
}

export const TUNNEL_CURVE = new THREE.CatmullRomCurve3(buildPoints(), false, "catmullrom", 0.5);

export function tunnelPoint(t: number, out = new THREE.Vector3()) {
  return TUNNEL_CURVE.getPointAt(THREE.MathUtils.clamp(t, 0, 1), out);
}

export function tunnelFrame(t: number) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  const pos = TUNNEL_CURVE.getPointAt(clamped);
  const tangent = TUNNEL_CURVE.getTangentAt(clamped);
  const up = new THREE.Vector3(0, 1, 0);
  const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();
  const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();
  return { pos, tangent, normal, binormal };
}

export const COLORS = {
  cyan: "#00e5ff",
  violet: "#8b7bff",
  white: "#e8ecf4",
  warm: "#ffe9c4",
  void: "#030308",
  abyss: "#060b16",
};
