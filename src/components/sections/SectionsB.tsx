"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import SplitText from "@/components/SplitText";
import { BIBLE, SKILLS } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* 6 · BIBLE READER — the calm chapter                                */
/* ------------------------------------------------------------------ */
export function BibleSection() {
  return (
    <Section id="bible">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-[#ffe9c4]/70">06 · THE ANCHOR</p>
        <motion.blockquote
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-3xl"
        >
          <p className="glow-white font-display text-2xl font-light leading-snug text-white md:text-4xl">
            &ldquo;{BIBLE.verse}&rdquo;
          </p>
          <cite className="mt-6 block font-mono text-[11px] tracking-[0.4em] text-[#ffe9c4]/80 not-italic">
            {BIBLE.ref}
          </cite>
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-10 max-w-xl text-sm leading-relaxed text-mist/55"
        >
          {BIBLE.body}
        </motion.p>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7 · SKILLS GALAXY                                                  */
/* ------------------------------------------------------------------ */
export function SkillsSection() {
  return (
    <Section id="skills">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">07 · THE CONSTELLATION</p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
          <SplitText text="SKILLS GALAXY" className="glow-cyan" />
        </h2>
        <div className="mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
          {SKILLS.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.6, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.2em] backdrop-blur-md ${
                i % 2
                  ? "border-violet/30 bg-violet/5 text-violet shadow-[0_0_20px_rgba(139,123,255,0.15)]"
                  : "border-cyan/30 bg-cyan/5 text-cyan shadow-[0_0_20px_rgba(0,229,255,0.15)]"
              }`}
            >
              {s}
            </motion.span>
          ))}
        </div>
        <p className="mt-10 font-mono text-[10px] tracking-[0.35em] text-mist/40">
          05 TOOLS SHIPPED · 100% SELF-TAUGHT · 00 PERMISSIONS WAITED FOR
        </p>
      </div>
    </Section>
  );
}

import Magnetic from "@/components/Magnetic";
import { TIMELINE, VISION, CONTACT, IDENTITY } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* 8 · TIMELINE                                                       */
/* ------------------------------------------------------------------ */
export function TimelineSection() {
  return (
    <Section id="timeline" height="220vh">
      <div className="mx-auto max-w-3xl">
        <p className="text-center font-mono text-[11px] tracking-[0.5em] text-violet/70">08 · THE PATH</p>
        <h2 className="mt-4 text-center font-display text-5xl font-bold tracking-tight text-white md:text-6xl">
          <SplitText text="THE PATH" className="glow-violet" />
        </h2>
        <div className="relative mt-16 flex flex-col gap-14">
          <span className="absolute left-[7px] top-0 h-full w-px bg-gradient-to-b from-cyan/60 via-violet/60 to-white/60" />
          {TIMELINE.map((m, i) => (
            <motion.div
              key={m.era}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-18%" }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
              className="relative pl-12"
            >
              <span
                className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border ${
                  i === TIMELINE.length - 1
                    ? "border-white bg-white shadow-[0_0_18px_4px_rgba(255,255,255,0.6)]"
                    : "border-violet bg-void shadow-[0_0_14px_2px_rgba(139,123,255,0.5)]"
                }`}
              />
              <h3 className="font-display text-2xl font-medium tracking-wide text-white">{m.era}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist/55">{m.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 9 · FUTURE VISION                                                  */
/* ------------------------------------------------------------------ */
export function VisionSection() {
  return (
    <Section id="vision" height="200vh">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-violet/70">09 · THE CHAMBER</p>
        <div className="mt-8 flex flex-col gap-2">
          {VISION.lines.map((l, i) => (
            <motion.h2
              key={l}
              initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1, delay: i * 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={`font-display text-4xl font-bold tracking-tight md:text-6xl ${
                i % 2 ? "stroke-text glow-violet" : "glow-cyan text-white"
              }`}
            >
              {l}
            </motion.h2>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1.2 }}
          className="mt-12 max-w-2xl text-sm leading-relaxed text-mist/60 md:text-base"
        >
          {VISION.body}
        </motion.p>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10 · CONTACT                                                       */
/* ------------------------------------------------------------------ */
export function ContactSection() {
  return (
    <Section id="contact" height="180vh">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">10 · THE PORTAL</p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
          <SplitText text="LET'S BUILD" className="glow-cyan" stagger={0.05} />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-mist/60 md:text-base"
        >
          Have a problem worth fixing? SaaS, browser extensions, AI-native tools, or a one-off fix that needs to exist
          yesterday. If it&apos;s a gap, I&apos;ll close it.
        </motion.p>
        <div className="mt-12 flex max-w-3xl flex-col items-stretch gap-3 md:flex-row md:flex-wrap md:justify-center">
          {CONTACT.links.map((l, i) => (
            <motion.div
              key={l.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
            >
              <Magnetic>
                <a
                  href={l.href}
                  target={l.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-full border border-cyan/25 bg-cyan/5 px-6 py-3 backdrop-blur-md transition-all duration-300 hover:border-cyan/70 hover:bg-cyan/10 hover:shadow-[0_0_35px_rgba(0,229,255,0.3)]"
                >
                  <span className="font-mono text-xs tracking-[0.25em] text-white">{l.label}</span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-mist/40 group-hover:text-cyan/80">{l.sub}</span>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-16 font-mono text-[10px] tracking-[0.4em] text-mist/35"
        >
          {CONTACT.outro} · © {IDENTITY.name}
        </motion.p>
      </div>
    </Section>
  );
}
