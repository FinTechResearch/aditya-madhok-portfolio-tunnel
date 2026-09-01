"use client";

import { useEffect, useState } from "react";
import { sound } from "@/lib/sound";

/**
 * Sound toggle — must be clicked (a real user gesture) before any audio
 * can start, which also satisfies browser autoplay policies.
 */
export default function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    // reflect engine state if toggled elsewhere
    const id = setInterval(() => setOn(sound.enabled), 500);
    return () => clearInterval(id);
  }, []);

  const handleClick = () => {
    sound.toggle();
    setOn(sound.enabled);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={on ? "Mute sound" : "Enable sound"}
      className="group fixed top-6 right-6 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 backdrop-blur-md transition-all duration-500 hover:border-cyan-300/40 hover:bg-white/[0.06] cursor-pointer"
    >
      {/* equalizer bars */}
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] rounded-full transition-all duration-300"
            style={{
              height: on ? undefined : "4px",
              background: on
                ? "linear-gradient(to top, #22d3ee, #8b7fff)"
                : "rgba(255,255,255,0.35)",
              animation: on
                ? `eq 0.9s ease-in-out ${i * 0.15}s infinite alternate`
                : "none",
              ...(on ? { height: "30%" } : {}),
            }}
          />
        ))}
      </span>
      <span className="font-mono text-[10px] tracking-[0.25em] text-white/60 transition-colors group-hover:text-white/90">
        {on ? "SOUND ON" : "SOUND OFF"}
      </span>
      <style jsx global>{`
        @keyframes eq {
          from {
            height: 20%;
          }
          to {
            height: 100%;
          }
        }
      `}</style>
    </button>
  );
}
