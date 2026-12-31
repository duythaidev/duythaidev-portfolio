
export const profile = {
  name: "duythaidev",
  role: "Full-stack Developer",
  email: "contact@duythaidev.com",
  location: "Hanoi, Vietnam",
  availability: "Available for work",
  headline: ["Building products where", "design meets engineering"],
  sub: "Full-stack developer building products across the stack, from airline distribution to SAT prep platforms.",
  trustLine: ["Full-stack Developer", "30+ products", "100K+ users"],
  socials: [
    { label: "GitHub", href: "https://github.com/duythaidev" },
    { label: "LinkedIn", href: "https://linkedin.com/in/duythaidev" },
    { label: "Facebook", href: "https://facebook.com/duythaidev" },
  ],
};

export const companies = [
  "Vietnam Airlines",
  "FPT Software",
  "10SAT",
  "TinZ",
  "10 Group",
];

export const about = {
  lead: "An engineer who cares about",
  leadAccent: "the last 10%",
  tail: "that users actually feel.",
  body: "I work at the seam between architecture and interface: designing the data flow, then building the screen that sits on top of it. Most of my work is invisible: the query that returns in 40ms, the state machine that never gets stuck, the layout that holds at 320px.",
  stats: [
    {
      value: "20",
      label: "Projects",
      note: "Projects built and shipped end to end.",
      tone: "photo",
    },
    {
      value: "100%",
      label: "Commitment",
      note: "Ship small, ship often, measure everything.",
      tone: "muted",
    },
    {
      value: "30+",
      label: "Products",
      note: "Platforms and systems delivered to real users.",
      tone: "lime",
    },
    {
      value: "100K+",
      label: "Users",
      note: "Monthly active users across systems I've built.",
      tone: "ink",
    },
  ],
};

export const services = [
  {
    title: "Product engineering",
    body: "End-to-end product builds with Next.js, React and TypeScript, from schema to shipped screen.",
    image: "/aeline/work-1.webp",
  },
  {
    title: "Design systems",
    body: "Component libraries, tokens and motion rules that stay consistent as the team and the product grow.",
    image: "/aeline/work-2.webp",
  },
  {
    title: "Architecture & performance",
    body: "Microservices, event-driven flows, and the Core Web Vitals work that makes them feel instant.",
    image: "/aeline/work-3.webp",
  },
];

export const expertise = [
  {
    title: "Interface engineering",
    body: "Accessible, pixel-accurate UI built on primitives that survive redesigns.",
    visual: "ui",
  },
  {
    title: "Event-driven backends",
    body: "Services that talk through queues and sagas instead of tight coupling.",
    visual: "flow",
  },
  {
    title: "Performance discipline",
    body: "LCP, INP and bundle budgets treated as product requirements, not clean-up.",
    visual: "perf",
  },
  {
    title: "System design",
    body: "Boundaries, contracts and failure modes decided before the first line of code.",
    visual: "orbit",
  },
];

export const stackGroups = [
  {
    label: "Frontend",
    items: ["TypeScript", "React 19", "Next.js", "Tailwind CSS", "Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Express", "Java 17", "Spring Boot"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Redis"],
  },
  {
    label: "Messaging & infra",
    items: ["RabbitMQ", "Kafka", "Docker", "Keycloak"],
  },
];

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;

  milestone: string;
  points: string[];
  tags?: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    period: "Sep 2026 - Present",
    role: "Full-stack Developer",
    company: "10 Group / Pencil LMS",
    milestone: "Learning platform",
    points: [
      "Built a real-time collaborative whiteboard with Excalidraw and LiveKit data channels on an 8-service microservices architecture.",
      "Optimized whiteboard to sustain 60 FPS and broadcast board changes at around 300ms under a 100-participant class load.",
      "Built a multi-tenant MCP server module exposing allowlisted tools for AI agents, cutting lecturer report and class preparation time by 80%.",
      "Developed a multi-tenant file drive with org-wide and personal spaces plus per-user storage quota enforcement.",
    ],
    tags: ["Next.js", "Java 21", "Spring Boot", "PostgreSQL", "RabbitMQ", "MCP"],
    current: true,
  },
  {
    period: "Feb 2026 - Present",
    role: "Full-stack Developer",
    company: "10 Group / SAT Global",
    milestone: "SAT prep platform",
    points: [
      "Refactored a legacy React app into a scalable Next.js application, extracting reusable components and removing 5,000+ lines of duplicated code.",
      "Moved mock-test filtering and pagination server-side with Redis caching and S3 images, cutting load time from 7s to 100ms.",
      "Built a custom multilingual CMS on headless WordPress, publishing 500+ localized posts across 5 languages.",
      "Built a selective SAT admission pipeline into 8,000+ indexable pages with a 0.73s mobile LCP.",
    ],
    tags: ["Next.js", "Java 17", "Spring Boot", "WordPress", "Redis", "Three.js"],
    current: true,
  },
  {
    period: "Jul 2025 - Jan 2026",
    role: "Full-stack Developer",
    company: "FPT Software / ECP",
    milestone: "Airline distribution",
    points: [
      "Built management and developer portals on a 7-service Spring Boot Clean Architecture with OpenAPI-first contracts.",
      "Built transaction search and step-by-step service trace views with client-side gzip SOAP XML decoding.",
      "Built order report pages and a sync job, removing three table joins and cutting report load time by roughly 70%.",
      "Built environment monitors and scheduled Prometheus alert jobs for operations teams.",
    ],
    tags: ["React", "Java 17", "Spring Boot", "RabbitMQ", "Prometheus"],
  },
  {
    period: "Sep 2024 - Jun 2025",
    role: "Part-time Backend Developer",
    company: "10 Group / TinZ",
    milestone: "Training platform",
    points: [
      "Developed backend modules for user management, class openings with nested schedules, and Excel reporting across 30,000+ learner records.",
      "Built scheduled jobs to grant Google Drive folder permissions on enrollment and revoke access after course expiry.",
    ],
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "Redis", "Google Drive API"],
  },
];

export type ProjectCategory = "Platform" | "Console" | "Internal";

export type Project = {
  title: string;
  meta: string;
  summary: string;
  tags: string[];
  image: string;

  href: string;
  category: ProjectCategory;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "ECP: Airline Distribution Platform",
    meta: "Vietnam Airlines / FPT Software",
    summary:
      "Ten services carrying booking traffic for a national carrier, orchestrated with sagas over RabbitMQ.",
    tags: ["Java 17", "Spring Boot", "RabbitMQ", "Keycloak"],
    image: "/projects/ecp.webp",
    href: "",
    category: "Internal",
    featured: true,
  },
  {
    title: "9Study",
    meta: "9study.vn",
    summary: "University admissions and exam-prep platform with SEO-driven school pages and practice exams.",
    tags: ["Next.js", "SEO", "React"],
    image: "/projects/9study.jpg",
    href: "https://9study.vn",
    category: "Platform",
    featured: true,
  },
  {
    title: "10SAT",
    meta: "10sat.edu.vn",
    summary: "SAT prep ecosystem: question bank, mock exams, scoring and an operations console.",
    tags: ["React", "Node.js", "MongoDB", "Redis"],
    image: "/projects/10sat.jpg",
    href: "https://10sat.edu.vn",
    category: "Platform",
    featured: true,
  },
  {
    title: "SAT Pencil / Satizen",
    meta: "satizen.ai",
    summary: "Digital SAT practice with adaptive paths and a global-facing public site.",
    tags: ["React", "TypeScript", "Vite"],
    image: "/projects/satpencil.jpg",
    href: "https://satizen.ai",
    category: "Platform",
  },
  {
    title: "TOEIC Pencil",
    meta: "penciltest.ai",
    summary: "AI-guided TOEIC practice with seven-part drills and full mock tests.",
    tags: ["Next.js", "AI", "SEO"],
    image: "/projects/toeic-pencil.jpg",
    href: "https://penciltest.ai",
    category: "Platform",
  },
  {
    title: "LMS Pencil",
    meta: "lmspencil.com",
    summary: "Multi-tenant centre management and online test platform.",
    tags: ["Next.js", "Multi-tenant", "Prisma"],
    image: "/projects/lms-pencil.jpg",
    href: "https://lmspencil.com",
    category: "Platform",
  },
  {
    title: "Chat Pencil",
    meta: "chat.aipencil.ai",
    summary: "AI sales and support chatbot with a self-serve trial funnel.",
    tags: ["Next.js", "LLM", "Chatbot"],
    image: "/projects/aipencil-chat.jpg",
    href: "https://chat.aipencil.ai",
    category: "Platform",
  },
  {
    title: "TinZ",
    meta: "tinz.vn",
    summary: "Training and certification portal with class registration and mock exams.",
    tags: ["Next.js", "Prisma", "Drive API"],
    image: "/projects/tinz.jpg",
    href: "https://tinz.vn",
    category: "Platform",
  },
  {
    title: "10Tech Solutions",
    meta: "10tech.vn",
    summary: "Education technology site with service pages, case studies and SEO structure.",
    tags: ["Next.js", "SEO"],
    image: "/projects/10tech.jpg",
    href: "https://10tech.vn",
    category: "Platform",
  },
  {
    title: "10Education",
    meta: "10education.vn",
    summary: "University admissions and exam preparation platform.",
    tags: ["Next.js", "SEO"],
    image: "/projects/10education.jpg",
    href: "https://10education.vn",
    category: "Platform",
  },
  {
    title: "DragonTest / HSK Pencil",
    meta: "dragontest.ai",
    summary: "Free HSK and HSKK practice with an AI tutor.",
    tags: ["React", "AI", "HSK"],
    image: "/projects/dragontest.jpg",
    href: "https://dragontest.ai",
    category: "Platform",
  },
  {
    title: "10English: IELTS",
    meta: "ielts-frontend-dev.aipencil.ai",
    summary: "IELTS learning product frontend.",
    tags: ["Next.js", "IELTS"],
    image: "/projects/ielts-frontend.jpg",
    href: "https://ielts-frontend-dev.aipencil.ai",
    category: "Platform",
  },
  {
    title: "TuviUni",
    meta: "tuviuni.vn",
    summary: "Astrology-guided career and university choice platform.",
    tags: ["Next.js", "SEO"],
    image: "/projects/tuviuni.jpg",
    href: "https://tuviuni.vn",
    category: "Platform",
  },
  {
    title: "Tử vi Thiên Phủ",
    meta: "tuvithienphu.vn",
    summary: "Astrology content and consultation platform.",
    tags: ["Next.js", "SEO"],
    image: "/projects/thienphu.jpg",
    href: "https://tuvithienphu.vn",
    category: "Platform",
  },
  {
    title: "Bách Việt Cầm",
    meta: "bachvietcam.io.vn",
    summary: "Public-facing product site.",
    tags: ["Web", "SEO"],
    image: "/projects/bachvietcam.jpg",
    href: "https://bachvietcam.io.vn",
    category: "Platform",
  },
];

export const testimonials = [
  {
    quote:
      "Thai doesn't just write code. He understands the business goal behind it and pushes back when the requirement is wrong.",
    name: "Engineering Lead",
    org: "Airline platform team",
  },
  {
    quote:
      "The redesign shipped two weeks early and our Lighthouse score went from 61 to 97. No drama, no regressions.",
    name: "Product Manager",
    org: "EdTech platform",
  },
  {
    quote:
      "He left behind a design system the team still uses two years later. That's the part nobody else managed.",
    name: "CTO",
    org: "Series A startup",
  },
  {
    quote:
      "Calm under a deadline, precise in review, and genuinely good at explaining trade-offs to non-engineers.",
    name: "Head of Product",
    org: "Fintech",
  },
];

export const engagement = [
  {
    name: "Consulting",
    blurb: "For teams that need a second opinion before committing.",
    price: "$95",
    unit: "/hour",
    features: [
      "Architecture and code review",
      "Performance audit with fixes",
      "Hiring and stack guidance",
      "Async follow-up notes",
    ],
    highlighted: false,
    cta: "Book a call",
  },
  {
    name: "Contract",
    blurb: "Embedded in your team, shipping against your roadmap.",
    price: "$5,500",
    unit: "/month",
    features: [
      "Dedicated full-stack developer",
      "Full product builds end to end",
      "Design system ownership",
      "Weekly demos and written updates",
    ],
    highlighted: true,
    cta: "Check availability",
  },
  {
    name: "Full-time",
    blurb: "Looking for one team to go deep with.",
    price: "Let's talk",
    unit: "",
    features: [
      "Full-stack developer role",
      "Remote-first, GMT+7",
      "Product-minded engineering",
      "Long-horizon ownership",
    ],
    highlighted: false,
    cta: "Send an intro",
  },
];
