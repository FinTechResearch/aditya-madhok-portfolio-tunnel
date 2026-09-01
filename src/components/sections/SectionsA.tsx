"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SplitText from "@/components/SplitText";
import { IDENTITY } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* 1 · ARRIVAL — floating in darkness, a point of light               */
/* ------------------------------------------------------------------ */
export function Arrival() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const filter = useTransform(scrollYProgress, [0, 0.6], ["blur(0px)", "blur(14px)"]);

  return (
    <section ref={ref} className="relative h-[160vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center">
        <motion.div style={{ opacity, y, filter }} className="flex flex-col items-center text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1.2 }}
            className="mb-8 font-mono text-[11px] tracking-[0.5em] text-cyan/80"
          >
            PORTFOLIO — TUNNEL EDITION
          </motion.p>

          <h1 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight text-white md:text-[9vw]">
            <SplitText text="ADITYA" delay={0.6} className="glow-white block" />
            <SplitText text="MADHOK" delay={1.0} className="glow-cyan block text-mist/90" />
          </h1>

          <div className="mt-10 flex flex-col gap-2 md:flex-row md:gap-8">
            {IDENTITY.roles.map((r, i) => (
              <motion.span
                key={r}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 + i * 0.18, duration: 0.8 }}
                className="font-mono text-xs tracking-[0.35em] text-mist/60"
              >
                {r}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4, 1] }}
          transition={{ delay: 2.6, duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
          className="absolute bottom-14 flex flex-col items-center gap-3"
        >
          <span className="font-mono text-[10px] tracking-[0.5em] text-mist/50">SCROLL TO ENTER</span>
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-cyan to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

import Section from "./Section";
import { PHILOSOPHY_WORDS, PHILOSOPHY_STEPS, PROJECTS, FREQUENZ, SCRIPTWAVE } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* 2 · CORE PHILOSOPHY                                                */
/* ------------------------------------------------------------------ */
export function Philosophy() {
  return (
    <Section id="philosophy">
      <div className="flex flex-col items-center gap-16 text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">02 · CORE PHILOSOPHY</p>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-12">
          {PHILOSOPHY_WORDS.map((w, i) => (
            <div key={w} className="flex items-center gap-4 md:gap-12">
              <SplitText
                text={w}
                delay={i * 0.25}
                className={`font-display text-6xl font-bold tracking-tight md:text-8xl ${
                  i === 0 ? "glow-cyan text-cyan" : i === 1 ? "glow-violet text-violet" : "glow-white text-white"
                }`}
              />
              {i < PHILOSOPHY_WORDS.length - 1 && <span className="hidden text-2xl text-mist/30 md:inline">→</span>}
            </div>
          ))}
        </div>
        <div className="grid max-w-4xl gap-8 md:grid-cols-3">
          {PHILOSOPHY_STEPS.map((s, i) => (
            <motion.div
              key={s.index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.8 }}
              className="text-left"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-violet/70">{s.index}</span>
              <h3 className="mt-2 font-display text-lg font-medium text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/55">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3 · PROJECT CORRIDOR                                               */
/* ------------------------------------------------------------------ */
export function ProjectCorridor() {
  return (
    <>
      {PROJECTS.map((p, i) => (
        <Section key={p.id} id={`project-${p.id}`} height="190vh">
          <div className={`flex flex-col gap-10 ${i % 2 ? "md:items-end md:text-right" : ""}`}>
            <div>
              <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">{p.index} · SELECTED BUILD</p>
              <h2 className="mt-4 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
                <SplitText text={p.title} className={i % 2 ? "glow-violet" : "glow-cyan"} />
              </h2>
              <p className="mt-3 font-mono text-xs tracking-[0.25em] text-mist/50">{p.subtitle}</p>
            </div>
            <div className={`grid max-w-3xl gap-8 md:grid-cols-2 ${i % 2 ? "md:text-right" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.9 }}
              >
                <span className="font-mono text-[10px] tracking-[0.3em] text-mist/40">THE PROBLEM</span>
                <p className="mt-3 text-base leading-relaxed text-mist/75">{p.problem}</p>
                <span className="mt-8 block font-mono text-[10px] tracking-[0.3em] text-mist/40">THE BUILD</span>
                <p className="mt-3 text-base leading-relaxed text-mist/75">{p.solution}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.9, delay: 0.15 }}
                className="flex flex-col justify-between gap-6"
              >
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-cyan/90">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="border-l-2 border-violet/50 pl-4 text-sm italic leading-relaxed text-mist/60 md:border-l-0 md:border-r-2 md:pl-0 md:pr-4">
                  {p.outcome}
                </p>
              </motion.div>
            </div>
          </div>
        </Section>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · FREQUENZ                                                       */
/* ------------------------------------------------------------------ */
export function FrequenzSection() {
  return (
    <Section id="frequenz">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">04 · SOUND BECOMES MOTION</p>
        <h2 className="mt-6 font-display text-[16vw] font-bold leading-none tracking-tight text-white md:text-[9vw]">
          <SplitText text="FREQUENZ" className="glow-cyan" stagger={0.05} />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-mist/65"
        >
          {FREQUENZ.body}
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FREQUENZ.tags.map((t) => (
            <span key={t} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-cyan/90">{t}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5 · SCRIPTWAVE                                                     */
/* ------------------------------------------------------------------ */
export function ScriptWaveSection() {
  return (
    <Section id="scriptwave">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-violet/70">05 · AI PROCESSING</p>
        <h2 className="mt-6 font-display text-[14vw] font-bold leading-none tracking-tight text-white md:text-[8vw]">
          <SplitText text="SCRIPTWAVE" className="glow-violet" stagger={0.045} />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-mist/65"
        >
          {SCRIPTWAVE.body}
        </motion.p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 font-mono text-[10px] tracking-[0.25em]">
          {SCRIPTWAVE.stages.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.12 }}
              className="flex items-center gap-3"
            >
              <span className="rounded border border-violet/30 bg-violet/5 px-3 py-1 text-violet">{s}</span>
              {i < SCRIPTWAVE.stages.length - 1 && <span className="text-mist/30">→</span>}
            </motion.span>
          ))}
        </div>
      </div>
    </Section>
  );
}
