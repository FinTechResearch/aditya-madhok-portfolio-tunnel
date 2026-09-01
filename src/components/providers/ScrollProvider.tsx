"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState } from "@/lib/utils";
import { sound } from "@/lib/sound";

/**
 * Smooth-scroll provider.
 * Lenis drives a 0..1 progress value into the mutable `scrollState`
 * (read every frame by the WebGL scene without React re-renders),
 * keeps GSAP ScrollTrigger in sync, and tracks mouse for parallax.
 */
export default function ScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      // drive the procedural soundscape from scroll metrics (cheap ramps)
      sound.update(scrollState.progress, scrollState.velocity);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.progress = Math.min(1, Math.max(0, window.scrollY / max));
      scrollState.velocity = lenis.velocity;
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);
    onScroll();

    const onMouse = (e: MouseEvent) => {
      scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return <>{children}</>;
}
