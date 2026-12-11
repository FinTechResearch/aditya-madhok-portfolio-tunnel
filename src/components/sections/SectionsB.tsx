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
        <h2 className="sr-only">The Anchor</h2>
        <motion.blockquote
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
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
          initial={{ y: 10 }}
          whileInView={{ y: 0 }}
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
              initial={{ scale: 0.85 }}
              whileInView={{ scale: 1 }}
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
import { EmailIcon, GitHubIcon, LinkedInIcon, TopmateIcon } from "@/components/ui/icons";
import { TIMELINE, VISION, CONTACT, IDENTITY, type ContactLink } from "@/lib/content";

function ContactIcon({ icon, className }: { icon: ContactLink["icon"]; className?: string }) {
  if (icon === "github") return <GitHubIcon className={className} />;
  if (icon === "linkedin") return <LinkedInIcon className={className} />;
  if (icon === "topmate") return <TopmateIcon className={className} />;
  return <EmailIcon className={className} />;
}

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
              initial={{ x: -30 }}
              whileInView={{ x: 0 }}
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
              initial={{ y: 30 }}
              whileInView={{ y: 0 }}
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
          initial={{ y: 10 }}
          whileInView={{ y: 0 }}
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
  const featuredLinks = CONTACT.links.filter((l) => l.featured);
  const secondaryLinks = CONTACT.links.filter((l) => !l.featured);

  return (
    <Section id="contact" height="180vh">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-[11px] tracking-[0.5em] text-cyan/70">10 · THE PORTAL</p>
        <h2 className="mt-6 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
          <SplitText text="LET'S BUILD" className="glow-cyan" stagger={0.05} />
        </h2>
        <motion.p
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-mist/60 md:text-base"
        >
          Have a problem worth fixing? SaaS, browser extensions, AI-native tools, or a one-off fix that needs to exist
          yesterday. If it&apos;s a gap, I&apos;ll close it.
        </motion.p>

        {/* Featured: the two profiles that matter most. */}
        <div className="mt-12 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
          {featuredLinks.map((l, i) => {
            const violet = l.accent === "violet";
            return (
              <motion.div
                key={l.href}
                initial={{ scale: 0.92 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              >
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${l.label} — ${l.sub}`}
                  className={`group flex h-full items-center justify-between gap-4 rounded-2xl border px-6 py-5 backdrop-blur-md transition-all duration-300 ${
                    violet
                      ? "border-violet/30 bg-gradient-to-br from-violet/10 via-void/70 to-cyan/5 hover:border-violet/70 hover:shadow-[0_0_40px_rgba(139,123,255,0.3)]"
                      : "border-cyan/30 bg-gradient-to-br from-cyan/10 via-void/70 to-violet/5 hover:border-cyan/70 hover:shadow-[0_0_40px_rgba(0,229,255,0.3)]"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border bg-white/5 ${
                        violet ? "border-violet/40 text-violet" : "border-cyan/40 text-cyan"
                      }`}
                    >
                      <ContactIcon icon={l.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-left">
                      <span className="block font-mono text-sm tracking-[0.25em] text-white">{l.label}</span>
                      <span className="mt-1 block font-mono text-[9px] tracking-[0.2em] text-mist/45">{l.sub}</span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-lg text-mist/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
                  >
                    ↗
                  </span>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary: Topmate (side by side) and email. */}
        <div className="mt-4 flex max-w-3xl flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          {secondaryLinks.map((l, i) => (
            <motion.div
              key={l.href}
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 + i * 0.08, duration: 0.6 }}
            >
              <Magnetic>
                <a
                  href={l.href}
                  target={l.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={l.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  aria-label={`${l.label} — ${l.sub}`}
                  className="group flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-3 backdrop-blur-md transition-all duration-300 hover:border-cyan/60 hover:bg-cyan/10 hover:shadow-[0_0_28px_rgba(0,229,255,0.22)]"
                >
                  <ContactIcon
                    icon={l.icon}
                    className="h-4 w-4 text-mist/50 transition-colors duration-300 group-hover:text-cyan"
                  />
                  <span className="font-mono text-xs tracking-[0.25em] text-white">{l.label}</span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-mist/40 group-hover:text-cyan/80">
                    {l.sub}
                  </span>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ y: 8 }}
          whileInView={{ y: 0 }}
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
