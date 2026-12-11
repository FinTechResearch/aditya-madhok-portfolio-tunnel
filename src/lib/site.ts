/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL when the custom domain goes live. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aditya-madhok-portfolio-tunnel.vercel.app"
).replace(/\/$/, "");

/** Public profile and contact destinations — one source of truth. */
export const LINKS = {
  github: "https://github.com/FinTechResearch",
  linkedin: "https://www.linkedin.com/in/aditya-madhok-035359l44a",
  topmate: "https://topmate.io/adityamadhok",
  topmateBooking: "https://topmate.io/adityamadhok/2344355",
  email: "adityamadhok2026@gmail.com",
} as const;

export const SITE = {
  name: "Aditya Madhok",
  title: "Aditya Madhok — Python & Web Apps",
  description:
    "Aditya Madhok builds Python and SQLite3 web apps — turning ideas into working applications. Explore the projects, the process, and a portfolio built to ship.",
  ogTitle: "Aditya Madhok — Python & Web Apps",
  ogAlt: "Aditya Madhok — Python & Web Apps",
  email: LINKS.email,
  sameAs: [LINKS.github, LINKS.linkedin, LINKS.topmate],
  knowsAbout: [
    "Python",
    "SQLite3",
    "Web app development",
    "AI engineering",
    "Workflow automation",
    "SaaS development",
    "Browser extensions",
    "LLM pipelines",
    "Text-to-speech pipelines",
    "Prompt engineering",
  ],
} as const;
