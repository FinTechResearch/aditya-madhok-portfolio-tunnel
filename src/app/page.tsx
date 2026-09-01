"use client";
import dynamic from "next/dynamic";
import ScrollProvider from "@/components/providers/ScrollProvider";
import CursorGlow from "@/components/CursorGlow";
import SoundToggle from "@/components/SoundToggle";
import { Arrival, Philosophy, ProjectCorridor, FrequenzSection, ScriptWaveSection } from "@/components/sections/SectionsA";
import {
  BibleSection,
  SkillsSection,
  TimelineSection,
  VisionSection,
  ContactSection,
} from "@/components/sections/SectionsB";

/** WebGL tunnel is heavy — load it client-side, after first paint. */
const Experience = dynamic(() => import("@/components/experience/Experience"), {
  ssr: false,
  loading: () => <div className="canvas-fixed bg-void" />,
});

export default function Home() {
  return (
    <ScrollProvider>
      <Experience />
      <CursorGlow />
      <SoundToggle />
      <div className="grain-overlay" aria-hidden />
      <div className="vignette-overlay" aria-hidden />

      <main className="content-layer">
        <Arrival />
        <Philosophy />
        <ProjectCorridor />
        <FrequenzSection />
        <ScriptWaveSection />
        <BibleSection />
        <SkillsSection />
        <TimelineSection />
        <VisionSection />
        <ContactSection />
      </main>
    </ScrollProvider>
  );
}
