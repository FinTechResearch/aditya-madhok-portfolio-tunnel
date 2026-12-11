"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Shared section shell.
 * Tall scroll region; the content panel is pinned while its slice of the
 * journey plays, then releases. Depth-fades + parallax are automatic.
 */
export default function Section({
  id,
  height = "170vh",
  children,
}: {
  id: string;
  height?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [90, 0, -90]);
  // Never drop to 0: below-the-fold content must stay indexable/visible
  // for crawlers and users who do not trigger scroll animations.
  const opacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0.65, 1, 1, 0.65]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.96]);

  return (
    <section ref={ref} id={id} style={{ height }} className="relative">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity, scale }} className="w-full max-w-6xl px-6 md:px-12">
          {children}
        </motion.div>
      </div>
    </section>
  );
}
