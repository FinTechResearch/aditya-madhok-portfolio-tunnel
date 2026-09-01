"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Glowing cursor halo + precise dot. Desktop only. */
export default function CursorGlow() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 250, damping: 25, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 250, damping: 25, mass: 0.6 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-50 h-[500px] w-[500px] rounded-full"
        style={{
          x: sx,
          y: sy,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.07) 0%, rgba(139,123,255,0.05) 35%, transparent 70%)",
        }}
      />
      <motion.div
        className="pointer-events-none fixed z-50 h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(0,229,255,0.8)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
    </>
  );
}
