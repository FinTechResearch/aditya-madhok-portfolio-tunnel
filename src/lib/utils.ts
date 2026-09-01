import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Global mutable scroll/mouse state — read inside useFrame without React re-renders. */
export const scrollState = {
  progress: 0, // 0..1 through the whole page
  velocity: 0,
  mouseX: 0, // -1..1
  mouseY: 0,
  audioOn: false,
};

/** Eased read of scroll progress (cached per frame). */
let eased = 0;
export function getEasedProgress(delta = 0.08) {
  eased += (scrollState.progress - eased) * delta;
  return eased;
}
