import { LINKS } from "@/lib/site";

export type ContactLink = {
  label: string;
  href: string;
  sub: string;
  icon: "github" | "linkedin" | "topmate" | "email";
  featured?: boolean;
  accent?: "cyan" | "violet" | "neutral";
};

export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  stack: string[];
  outcome: string;
  meta: string[];
};

export const IDENTITY = {
  name: "ADITYA MADHOK",
  title: "PYTHON & WEB APPS",
  tagline: "Building things for the web.",
  roles: ["PYTHON", "SQLITE3", "WEB APPS"],
  statement: "From ideas to working applications.",
  motto: "LEARNING · BUILDING · INNOVATING",
  stats: [
    { value: "05", label: "TOOLS SHIPPED" },
    { value: "100%", label: "SELF-TAUGHT" },
    { value: "01", label: "INSTINCT, REPEATED" },
    { value: "00", label: "PERMISSIONS WAITED FOR" },
  ],
};

export const PHILOSOPHY_WORDS = ["NOTICE", "BUILD", "SHIP"];

export const PHILOSOPHY_STEPS = [
  {
    index: "01",
    title: "Notice the gap",
    body: "The gap nobody asked to fill. The chore everyone puts up with. That flicker of \u201cwhy is this still manual?\u201d \u2014 that's the input signal.",
  },
  {
    index: "02",
    title: "Build it end to end",
    body: "Design, code, price, list, support \u2014 on my own. Self-taught from whatever free tutorial was open in the next tab.",
  },
  {
    index: "03",
    title: "Ship, then find out",
    body: "Ship it, then find out who else needed it. Five tools later, the pattern is the product.",
  },
];
export const PROJECTS: Project[] = [
  {
    id: "origin",
    index: "01",
    title: "THE ORIGIN",
    subtitle: "PDF Extraction \u2192 TTS Pipeline",
    problem: "A PDF that took too long to read. A document too long to skim, text you just need copied out \u2014 and no reason it should take more than one click.",
    solution: "So I built the click, taught myself the rest from free tutorials, and shipped it as a real tool, priced and listed on my own. Then I noticed the extracted text could become an audiobook \u2014 if it passed through one more tool I had already built.",
    stack: ["Python", "Text Extraction", "TTS Pipeline"],
    outcome: "Two small utilities, designed to talk to each other. Sold independently.",
    meta: ["pipeline.py", "SHIPPED \u00b7 SELF-PRICED", "PDF \u2192 audiobook.mp3"],
  },
  {
    id: "frequenz",
    index: "02",
    title: "FREQUENZ",
    subtitle: "Real-Time Audio Visualizer",
    problem: "Music in one tab, coursework in another. Everyone's browser looks like that \u2014 and it always felt flat, static, dead.",
    solution: "A real-time visualizer that turns whatever is playing into motion, live, on the new tab page. Nobody asked for it. I just wanted the thing I stared at for eight hours a day to feel alive.",
    stack: ["Web Audio API", "Canvas Rendering", "Frequency Analysis"],
    outcome: "Other people wanted it too. Priced it myself, in tiers, and shipped it.",
    meta: ["frequenz.ts", "LIVE \u00b7 TIER-PRICED", "audio \u2192 motion"],
  },
  {
    id: "scriptwave",
    index: "03",
    title: "SCRIPTWAVE",
    subtitle: "AI Script Pipeline \u00b7 Groq / Llama 3.3",
    problem: "Creators watching a video back just to write it up \u2014 scrubbing, pausing, transcribing by hand.",
    solution: "Point it at any video: it pulls the transcript, runs it through Llama 3.3, and hands back a structured, ready-to-record script. Hook, body, CTA, teleprompter included.",
    stack: ["AI Integration", "Groq / Llama 3.3", "Prompt Engineering"],
    outcome: "This is where it stopped being just for me.",
    meta: ["scriptwave.ai", "AI PIPELINE", "MODEL: LLAMA 3.3"],
  },
  {
    id: "bible",
    index: "04",
    title: "SPIRITUAL BIBLE READER",
    subtitle: "A verse. A clean screen. A voice.",
    problem: "Not every problem is about saving time.",
    solution: "A verse, a clean screen, a voice reading it aloud when reading is not possible but listening is.",
    stack: ["Minimal UX", "TTS", "Quiet Design"],
    outcome: "Different tool, same instinct: notice the gap, close it, keep it simple.",
    meta: ["psalms.tsx", "PEACE MODE", "PSALM 119:105"],
  },
];

export const FREQUENZ = {
  title: "FREQUENZ",
  body: "A real-time visualizer that turns whatever is playing into motion. Web Audio API, live frequency analysis, tier-priced and shipped.",
  tags: ["WEB AUDIO API", "CANVAS", "FREQUENCY ANALYSIS", "TIER-PRICED"],
};

export const SCRIPTWAVE = {
  title: "SCRIPTWAVE",
  body: "Point it at any video. Transcript in, Llama 3.3 in the middle, a ready-to-record script out. Hook. Body. CTA. Teleprompter.",
  stages: ["TRANSCRIPT", "LLAMA 3.3", "HOOK", "BODY", "CTA"],
};

export const BIBLE = {
  verse: "Thy word is a lamp unto my feet, and a light unto my path.",
  ref: "PSALM 119:105",
  body: "Spiritual Bible Reader \u2014 a verse, a clean screen, a voice reading it aloud when reading is not possible but listening is. Different tool, same instinct: notice the gap, close it, keep it simple.",
};

export const SKILLS = [
  "PYTHON", "AI & AUTOMATION", "LLM PIPELINES", "BROWSER EXTENSIONS",
  "SAAS", "APIS", "DATABASES \u00b7 SQLITE", "HTML \u00b7 CSS \u00b7 JS",
  "JAVA \u00b7 ANDROID", "GIT & GITHUB", "TTS PIPELINES", "PROMPT ENGINEERING",
];

export const TIMELINE = [
  { era: "LEARNING", note: "Self-taught from free tutorials, one tab ahead." },
  { era: "BUILDING", note: "The first tool existed before the permission did." },
  { era: "SELLING", note: "Priced it myself, listed it myself." },
  { era: "SHIPPING", note: "Five tools. Ship early, ship often." },
  { era: "FREELANCING", note: "Custom AI web apps & automation \u2014 same instinct, your problem." },
  { era: "FUTURE", note: "AI-native products, end to end, at scale." },
];

export const VISION = {
  lines: ["BUILDING PRODUCTS", "BUILDING SAAS", "BUILDING TOOLS", "BUILDING SYSTEMS"],
  body: "I want to build SaaS products and browser extensions that put my skillset to work for people at scale \u2014 not just for the person sitting next to me with the same problem. AI-native products, built and shipped end to end, on my own, without waiting for a title to make it official.",
};

export const CONTACT: {
  email: string;
  phone: string;
  links: ContactLink[];
  outro: string;
} = {
  email: LINKS.email,
  phone: "+91 84292 54399",
  links: [
    { label: "GITHUB", href: LINKS.github, sub: "THE CODE", icon: "github", featured: true, accent: "cyan" },
    { label: "LINKEDIN", href: LINKS.linkedin, sub: "THE RECORD", icon: "linkedin", featured: true, accent: "violet" },
    { label: "TOPMATE", href: LINKS.topmate, sub: "PROFILE", icon: "topmate" },
    { label: "TOPMATE", href: LINKS.topmateBooking, sub: "BOOK A SESSION", icon: "topmate" },
    { label: "EMAIL", href: `mailto:${LINKS.email}`, sub: "PRIMARY CHANNEL", icon: "email" },
  ],
  outro: "SHIP EARLY \u00b7 SHIP OFTEN \u00b7 SHIP YOURSELF",
};

/** Progress positions of each chapter inside the tunnel (0..1). */
export const CHAPTERS = [
  { id: "arrival", at: 0.0 },
  { id: "philosophy", at: 0.1 },
  { id: "projects", at: 0.22 },
  { id: "frequenz", at: 0.4 },
  { id: "scriptwave", at: 0.5 },
  { id: "bible", at: 0.6 },
  { id: "skills", at: 0.7 },
  { id: "timeline", at: 0.8 },
  { id: "vision", at: 0.9 },
  { id: "contact", at: 1.0 },
] as const;
