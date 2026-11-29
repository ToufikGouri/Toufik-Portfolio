// Single source of truth for everything the site says about Toufik.
// Edit here; the home page, case studies, metadata, JSON-LD and OG images read from it.

export const site = {
  name: "Toufik Gouri",
  role: "Frontend Developer",
  url: "https://toufikgouri.vercel.app",
  email: "toufikgouri2@gmail.com",
  // Subject pre-filled by every "Email me" link. Fixed on purpose: change it only here.
  emailSubject: "Frontend role",
  city: "Mumbai",
  country: "India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  pitch: "Frontend developer turning complex ideas into fast, polished products.",
  // The violet serif-italic accent inside the pitch (must be a substring of `pitch`).
  pitchAccent: "fast, polished products",
  // Search description keeps the stack names: recruiters search for them.
  description:
    "Frontend developer in Mumbai turning complex ideas into fast, polished products with React, Next.js and TypeScript, from product UI to design systems.",
  socials: {
    github: "https://github.com/ToufikGouri",
    linkedin: "https://www.linkedin.com/in/toufikgouri",
  },
} as const;

/* ---------------- Selected work (company projects) ---------------- */

export type Work = {
  slug: string;
  title: string;
  company: string;
  year: string;
  role: string;
  summary: string;
  outcome: string;
  stack: string[];
  art: "shield" | "library" | "extension";
};

export const work: Work[] = [
  {
    slug: "promptshield",
    title: "Promptshield",
    company: "Defenxee",
    year: "2026",
    role: "Sole frontend developer",
    summary:
      "The full UI for an AI data-protection platform: monitoring, proxy and infrastructure, and admin, with authentication and role-based access.",
    outcome: "Built from an empty repo and delivered on time for a client demo.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Zustand"],
    art: "shield",
  },
  {
    slug: "component-library",
    title: "Component libraries",
    company: "Quilr AI · Defenxee",
    year: "2025–26",
    role: "Built both libraries",
    // Resume: two different libraries. Quilr AI = extracted from a legacy repo; Defenxee = new shadcn library.
    summary:
      "Two shared UI libraries: one extracted from a legacy repo at Quilr AI, and one built on shadcn/ui at Defenxee and published through a private registry.",
    outcome: "Consistent UI across multiple apps; the Defenxee library upgraded to Tailwind v4, React 19 and Vite.",
    stack: ["shadcn/ui", "Storybook", "Verdaccio", "Tailwind v4"],
    art: "library",
  },
  {
    slug: "dlp-extensions",
    title: "DLP browser extensions",
    company: "Defenxee",
    year: "2026",
    role: "Frontend developer",
    summary:
      "Data-loss-prevention extensions for Chrome, Firefox and Edge from one WXT codebase, with Shadow DOM warning modals.",
    outcome: "Built for Chrome, Firefox and Edge from one codebase; v2 redesigned as a lightweight regex-based build.",
    stack: ["WXT", "Manifest V3", "Shadow DOM", "TypeScript"],
    art: "extension",
  },
];

/* ---------------- Built on my own ---------------- */

export const presnip = {
  slug: "presnip",
  title: "Presnip",
  tagline: "Save text you reuse. Insert it anywhere with a few keystrokes.",
  summary:
    "A browser extension with typed triggers in any text field, a search palette, and a full snippet manager. Everything stays on your device.",
  stack: ["WXT", "Manifest V3", "React 19", "Tailwind v4", "Vitest"],
  // The site links every store (Chrome Web Store, Edge Add-ons, Firefox Add-ons), so link the site.
  site: "https://presnip.vercel.app",
  year: "2026",
  role: "Designed and built it alone",
  outcome: "Live on the Chrome Web Store, Edge Add-ons and Firefox Add-ons.",
};

/* ---------------- Personal projects (3D carousel) ----------------
   Add a project by adding an entry here. Media is 1572×824 (Presnip's frame);
   other screenshots are cropped to that ratio. Newest first. */

export type PersonalProject = {
  title: string;
  year: string;
  tagline: string;
  summary: string;
  stack: string[];
  image: { src: string; alt: string };
  video?: { src: string; type: string }[];
  links: { label: string; href: string; primary?: boolean; internal?: boolean }[];
};

export const personalProjects: PersonalProject[] = [
  {
    title: presnip.title,
    year: presnip.year,
    tagline: presnip.tagline,
    summary: presnip.summary,
    stack: presnip.stack,
    image: {
      src: "/work/presnip.webp",
      alt: "Presnip's snippet list open in an email reply, after typing @ps:",
    },
    video: [
      { src: "/work/presnip-loop.webm", type: "video/webm" },
      { src: "/work/presnip-loop.mp4", type: "video/mp4" },
    ],
    links: [
      // The site lists every store Presnip is on, so visitors pick their own browser.
      { label: "Visit site", href: presnip.site, primary: true },
      { label: "Read the case study", href: `/work/${presnip.slug}`, internal: true },
    ],
  },
  {
    title: "Webly",
    year: "2024",
    tagline: "A blog platform run entirely from a headless CMS.",
    summary:
      "Homepage sections (hero carousel, hot topics, latest posts) are driven by Contentful, so content changes need no code. Lazy loading, pagination, skeleton states and a newsletter.",
    stack: ["React", "Tailwind CSS", "Contentful", "Vercel"],
    image: { src: "/work/webly.webp", alt: "Webly's homepage, then opening a blog post from Hot Topics" },
    video: [
      { src: "/work/webly-loop.webm", type: "video/webm" },
      { src: "/work/webly-loop.mp4", type: "video/mp4" },
    ],
    links: [{ label: "Live demo", href: "https://webly.vercel.app", primary: true }],
  },
  {
    // Facts from the repo (E:\Codes\Full_Stack\realstreak); the repo is private.
    title: "Realstreak",
    year: "2026",
    tagline: "A habit tracker where rest days never break your streak.",
    summary:
      "Planned breaks don’t count against you, and every skip gets a reason (weather, no time, sick) so the pattern shows. A dashboard with a heatmap and trends, AI insights on what makes you miss, and drag-to-reorder tasks.",
    stack: ["Next.js", "Supabase", "TanStack Query", "Zustand", "AI SDK", "Recharts"],
    image: {
      src: "/work/realstreak.webp",
      alt: "Realstreak's app: today's tasks with a skip reason, the consistency dashboard, and AI insights",
    },
    video: [
      { src: "/work/realstreak-loop.webm", type: "video/webm" },
      { src: "/work/realstreak-loop.mp4", type: "video/mp4" },
    ],
    links: [{ label: "Live demo", href: "https://realstreak1.vercel.app", primary: true }],
  },
  {
    title: "Udix",
    year: "2024",
    tagline: "A marketing-agency site built to show UI craft.",
    summary:
      "A frontend-only showcase: responsive layouts, hero sections, carousels, and clean product, pricing and contact pages with consistent polish.",
    stack: ["React", "Tailwind CSS", "Netlify"],
    image: { src: "/work/udix.webp", alt: "Udix's landing page with a sign-up form, scrolling to its services" },
    video: [
      { src: "/work/udix-loop.webm", type: "video/webm" },
      { src: "/work/udix-loop.mp4", type: "video/mp4" },
    ],
    links: [{ label: "Live demo", href: "https://udix7.netlify.app", primary: true }],
  },
];

/* ---------------- Experience ---------------- */

export type Role = { title: string; start: string; end: string; note?: string };

export type Job = {
  company: string;
  mark: string;
  roles: Role[]; // newest first; grouped like LinkedIn promotions
  summary: string;
  badges: string[];
  details: string[];
  stack: string[];
  caseStudy?: string;
};

export const experience: Job[] = [
  {
    company: "Defenxee",
    mark: "D",
    roles: [{ title: "Frontend Developer", start: "2026-04", end: "2026-10" }],
    // Resume: Promptshield (sole frontend) and the browser extensions for a DLP product are separate bullets.
    summary:
      "Sole frontend developer on Promptshield, an AI data-protection platform, built from scratch and delivered on time for a client demo. Also built cross-browser extensions (Chrome, Firefox, Edge) for a DLP product.",
    badges: ["Solo build", "Cross-browser extensions", "Tailwind v4 + React 19 upgrade"],
    details: [
      "Built the full Promptshield UI from scratch (monitoring, proxy and infrastructure, admin) with authentication and RBAC.",
      "Built a reusable shadcn component library with Storybook, distributed through a private Verdaccio registry, and led its upgrade to Tailwind v4, React 19 and Vite.",
      "Built cross-browser extensions (Chrome, Firefox, Edge) for a DLP product with WXT and Manifest V3, including Shadow DOM warning modals; redesigned v2 as a lightweight regex-based build.",
      "Set up team standards (ESLint, Prettier, Vitest, Husky, CI, branching rules, AI agent context files) and mentored a junior developer.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Zustand", "Storybook", "WXT"],
    caseStudy: "promptshield",
  },
  {
    company: "Quilr AI",
    mark: "Q",
    roles: [
      { title: "Associate Frontend Developer", start: "2025-01", end: "2026-04" },
      { title: "Frontend Intern", start: "2024-12", end: "2024-12", note: "Offered full-time within a month" },
    ],
    summary:
      "Built core product UI in Next.js and turned a legacy in-repo UI kit into a shared component library used across apps.",
    badges: ["40% better UI/UX metrics", "20% fewer production bugs"],
    details: [
      "Joined as an intern and was offered a full-time role within a month, based on performance and work quality.",
      "Extracted the shared component library from a single legacy repo into its own repo with Storybook for documentation and visual testing, keeping UI consistent across multiple apps.",
      "Built core product UI and features in Next.js with strong attention to UI detail and edge cases.",
      "Partnered with design and product through Figma and Jira, contributing to a 40% improvement in UI/UX metrics.",
      "Worked closely with QA to resolve frontend defects, reducing production bugs by 20%.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui", "Jotai", "Storybook"],
    caseStudy: "component-library",
  },
  {
    company: "CodTech IT Solutions",
    mark: "C",
    roles: [{ title: "Software Development Intern", start: "2024-08", end: "2024-10" }],
    summary: "Full-stack MERN internship: React features on the frontend, REST APIs and MongoDB schemas on the backend.",
    badges: [],
    details: [
      "Developed frontend features with React, JavaScript, HTML and CSS, and contributed to backend services in Express, MongoDB and Node.js.",
      "Built REST APIs and MongoDB schemas for core CRUD operations, with client-side state in Redux.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux"],
  },
];

/* ---------------- What I do ---------------- */

export const capabilities = [
  {
    title: "Product UI",
    body: "Interfaces that stay fast and predictable as the product grows, with state that scales.",
    tools: ["Next.js", "React 19", "TypeScript", "Zustand", "Jotai"],
  },
  {
    title: "Design systems",
    body: "Shared component libraries with real APIs, documented and versioned so every app stays consistent.",
    tools: ["shadcn/ui", "Storybook", "Verdaccio", "Tailwind v4", "Figma"],
  },
  {
    title: "Quality and delivery",
    body: "Standards, tests and reviews that keep production calm, plus an AI-assisted workflow I keep in check.",
    tools: ["Vitest", "ESLint", "Prettier", "Husky", "CI"],
  },
] as const;

// The full toolkit, from the resume's Skills section. The cards above highlight the
// core; this drifting line adds everything else, so it doesn't just repeat them.
export const marqueeTools = [
  "JavaScript",
  "TypeScript",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Redux",
  "Zustand",
  "Jotai",
  "Tailwind CSS",
  "shadcn/ui",
  "WXT",
  "Storybook",
  "Vitest",
  "Verdaccio",
  "GitHub",
  "Jira",
  "Figma",
  "Vercel",
];

/* ---------------- Helpers ---------------- */

const monthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

/** LinkedIn-style inclusive duration, e.g. "1 yr 5 mos". */
export function duration(start: string, end: string) {
  const months = monthIndex(end) - monthIndex(start) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
