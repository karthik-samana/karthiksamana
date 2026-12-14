export const profile = {
  name: "Karthik Samana",
  firstName: "Karthik",
  lastName: "Samana",
  role: "Software Development Engineer",
  company: "Amadeus Labs",
  location: "Bengaluru, India",
  timeZone: "Asia/Kolkata",
  email: "karthiksamana@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthik-samana",
  github: "https://github.com/karthik-samana",
  resume: "/karthik-samana-resume.pdf",
  intro:
    "I build the backend systems that settle airline tickets: high-volume C++ pipelines, databases that cost less to run, and migrations that land on the day they are scheduled.",
} as const;

export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type BoardStatus = "landed" | "presented" | "boarding";

export const statusBoard: {
  work: string;
  stage: string;
  when: string;
  status: BoardStatus;
  statusLabel: string;
}[] = [
  { work: "SPRF v7.3", stage: "Production cutover", when: "Oct 2026", status: "landed", statusLabel: "Landed" },
  { work: "UETTR store", stage: "Migration plan", when: "2026", status: "presented", statusLabel: "Presented" },
  { work: "Operation90", stage: "Building", when: "Now", status: "boarding", statusLabel: "Not yet live" },
];

export const about = {
  statement:
    "Most of my work happens where nobody looks until something breaks: settlement files, ticket-tracking stores, payment data that must never leak.",
  paragraphs: [
    "I joined Amadeus Labs as an intern in early 2024 and have spent the time since on systems that move real money for real airlines. The work rewards patience: profiling before rewriting, proving a migration in shadow before cutting over, and writing the tool that finds the bug instead of guessing at it.",
    "Outside work I build products end to end, from an AI interview-prep platform to the subtitle tooling I use to edit my own videos. Same habits, smaller teams.",
  ],
  facts: [
    { term: "Based in", detail: "Bengaluru, India" },
    { term: "Currently", detail: "Software Development Engineer, Amadeus Labs" },
    { term: "Studied", detail: "B.Tech in Computer Science, Sri Vasavi Engineering College, 2024" },
    { term: "Recognition", detail: "Two Quarterly Excellence Awards in a single year" },
  ],
} as const;

export type Highlight = {
  title: string;
  figure: string;
  detail: string;
  tags: string[];
};

export type Role = {
  id: string;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: Highlight[];
};

export const experience: Role[] = [
  {
    id: "sde",
    title: "Software Development Engineer",
    company: "Amadeus Labs",
    location: "Bengaluru",
    start: "Jul 2024",
    end: "Present",
    summary: "Airline settlement reporting, ticket-tracking data, and the tooling around them.",
    highlights: [
      {
        title: "Moved U.S. airline settlement reporting to SPRF v7.3",
        figure: "130K–160K ticket documents a day",
        detail:
          "Migrated the ARC TIES SPRF feed from v5.7 to v7.3 in C++: a 346-field mandatory format, now carrying Multiple Forms of Payment and 3D Secure reporting. I owned the October 2026 Control-M production cutover and retired the legacy v5.7 feed.",
        tags: ["C++", "Control-M", "Data migration"],
      },
      {
        title: "Wrote the validator that explained the June rollback",
        figure: "4,285 of 4,292 missing documents traced",
        detail:
          "A Python tool that compares v5.7 and v7.3 production files record by record. The team adopted it through a six-week shadow phase. It surfaced the VOID/CANX sale-reporting defect behind the rollback, plus country-code sourcing and conjunctive-ticket handling, which I then fixed in C++.",
        tags: ["Python", "C++", "Validation"],
      },
      {
        title: "Redesigned the UETTR ticket-tracking store for cost",
        figure: "~52% of a EUR 2.3M/yr platform bill",
        detail:
          "With two teammates, profiled 20 MariaDB clusters (one query scanned ~1.14M rows to return 16), evaluated 27 databases, and designed a dedicated partitioned store: ~90M rows and ~62 GB at an estimated EUR 454–615 a month. Presented a ten-year FinOps model and a six-phase migration plan to leadership.",
        tags: ["MariaDB", "Partitioning", "FinOps"],
      },
      {
        title: "Took card data out of PCI-DSS audit scope",
        figure: "One component removed from audit scope",
        detail:
          "Engineered an upstream C++/Protobuf sanitization layer that strips card data from UETTR payloads before they are stored.",
        tags: ["C++", "Protobuf", "PCI-DSS"],
      },
      {
        title: "Led a finite-state-machine receipt generator",
        figure: "New EDIFACT messages without rewrites",
        detail:
          "Led backend development of a C++ FSM module so EDI data-dictionary updates and new EDIFACT messages can be onboarded without reworking the generator.",
        tags: ["C++", "EDIFACT", "State machines"],
      },
      {
        title: "Built team tooling and mentored an intern team",
        figure: "Release tracker and onboarding portal",
        detail:
          "Built the CCB release tracker and the Ticketing Academy onboarding portal, and mentored interns prototyping a GPT-4o, LiveKit and RAG voice travel assistant.",
        tags: ["Tooling", "Mentoring", "RAG"],
      },
    ],
  },
  {
    id: "intern",
    title: "Software Engineer Intern",
    company: "Amadeus Labs",
    location: "Bengaluru",
    start: "Feb 2024",
    end: "Jun 2024",
    summary: "Generative AI for B2B airline layout deployments.",
    highlights: [
      {
        title: "Automated B2B layout deployments with generative AI",
        figure: "84% less manual effort",
        detail:
          "Built a full-stack pipeline in React, Django and C++ that automates layout deployments, plus a prompt-based LLM preview interface for client airlines.",
        tags: ["React", "Django", "C++", "LLM"],
      },
    ],
  },
];

export type ProjectId = "operation90" | "skarzone" | "tanglish";

export type Project = {
  id: ProjectId;
  name: string;
  kind: string;
  period: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    id: "operation90",
    name: "Operation90",
    kind: "AI interview-prep platform",
    period: "Sep 2026 to present",
    status: "Not yet live",
    summary:
      "A 90-day interview-prep platform for six roles and four languages. It started as Prep Agent, a $0-a-month study bot on Cloudflare Workers, and grew into a multi-user product.",
    highlights: [
      "Modular monolith, ~36k lines and 22 architecture decision records",
      "Event-sourced, partitioned PostgreSQL learner journal",
      "Deterministic plan compiler: 344 topics, 522 problems, a 312-case CI matrix",
      "Gemini tutoring and rubric-scored mock interviews with token and cost metering",
    ],
    stack: ["PostgreSQL", "Event sourcing", "Cloud Run", "Cloud SQL", "Cloudflare Workers", "Gemini", "OAuth 2.0 PKCE"],
    link: { href: "https://github.com/karthik-samana/prep-agent", label: "Prep Agent source on GitHub" },
  },
  {
    id: "skarzone",
    name: "Skar Zone",
    kind: "Content hub and sync pipeline",
    period: "Personal project",
    status: "Live",
    summary:
      "A content hub that updates itself. New YouTube uploads and iOS Shortcuts posts arrive through an event-driven pipeline, usually within ten seconds.",
    highlights: [
      "WebSub (PubSubHubbub) push sync with Bearer-authenticated ingest",
      "Cursor pagination: ~70% smaller payloads and 80% fewer queries",
      "OAuth-gated admin dashboard for publishing KPIs",
    ],
    stack: ["Next.js", "React", "Prisma", "LibSQL (Turso)", "WebSub", "OAuth"],
    link: { href: "https://github.com/karthik-samana/skarzone", label: "Source on GitHub" },
  },
  {
    id: "tanglish",
    name: "Tanglish SRT",
    kind: "Subtitle generator for creators",
    period: "Personal project",
    status: "In daily use",
    summary:
      "Dual-language subtitles for Tanglish (Telugu + English) videos. A hybrid faster-whisper and Gemini pipeline, wrapped in a Premiere Pro panel, turns two hours of captioning into under a minute.",
    highlights: [
      "faster-whisper for timing, Gemini for romanized Telugu and English captions",
      "Adobe Premiere Pro CEP extension that drops captions onto the timeline",
      "Part of a small set of editing utilities built for my own workflow",
    ],
    stack: ["Python", "faster-whisper", "Gemini", "Premiere Pro CEP"],
    link: { href: "https://github.com/karthik-samana/tanglish-srt-generator", label: "Source on GitHub" },
  },
];

export type SkillGroup = {
  name: string;
  skills: { name: string; usedIn?: string[] }[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    skills: [
      {
        name: "C++",
        usedIn: [
          "SPRF v7.3 migration",
          "PCI-DSS sanitization layer",
          "FSM receipt generator",
          "Layout deployment pipeline",
        ],
      },
      { name: "Python", usedIn: ["SPRF field-level validator", "Tanglish SRT"] },
      { name: "SQL", usedIn: ["UETTR store redesign", "Operation90"] },
      { name: "Java" },
      { name: "C" },
    ],
  },
  {
    name: "Backend and systems",
    skills: [
      { name: "REST APIs", usedIn: ["Operation90", "Skar Zone"] },
      { name: "Protobuf", usedIn: ["PCI-DSS sanitization layer"] },
      { name: "Microservices" },
      { name: "Linux and shell", usedIn: ["SPRF v7.3 cutover"] },
      { name: "Django", usedIn: ["Layout deployment pipeline"] },
      { name: "React", usedIn: ["Layout deployment pipeline", "Skar Zone"] },
    ],
  },
  {
    name: "Data",
    skills: [
      { name: "MariaDB", usedIn: ["UETTR store redesign"] },
      { name: "PostgreSQL", usedIn: ["Operation90", "UETTR database evaluation"] },
      { name: "ClickHouse", usedIn: ["UETTR database evaluation"] },
      { name: "SQLite", usedIn: ["Skar Zone"] },
      { name: "Query optimization", usedIn: ["UETTR store redesign", "Skar Zone"] },
      { name: "Partitioning", usedIn: ["UETTR store redesign", "Operation90"] },
      { name: "Event sourcing", usedIn: ["Operation90"] },
      { name: "Data migration", usedIn: ["SPRF v7.3 migration", "UETTR store redesign"] },
    ],
  },
  {
    name: "Cloud and operations",
    skills: [
      { name: "Google Cloud", usedIn: ["Operation90"] },
      { name: "Cloudflare Workers", usedIn: ["Operation90"] },
      { name: "CI/CD", usedIn: ["Operation90"] },
      { name: "Control-M", usedIn: ["SPRF v7.3 cutover"] },
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Azure" },
      { name: "Splunk and Grafana" },
    ],
  },
  {
    name: "Security and AI",
    skills: [
      { name: "PCI-DSS", usedIn: ["PCI-DSS sanitization layer"] },
      { name: "OAuth 2.0 and OIDC", usedIn: ["Operation90", "Skar Zone"] },
      { name: "LLM integration", usedIn: ["Operation90", "Tanglish SRT", "Layout deployment pipeline"] },
      { name: "RAG", usedIn: ["Voice travel assistant (mentored)"] },
    ],
  },
];
