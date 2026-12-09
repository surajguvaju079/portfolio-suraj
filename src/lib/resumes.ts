import { profile } from "./portfolio";

export const resumeRoles = [
  "app-developer",
  "backend-developer",
  "full-stack-developer",
  "devops-engineer",
] as const;
export type ResumeRole = (typeof resumeRoles)[number];
export type ResumeProject = {
  name: string;
  stack: string;
  bullets: string[];
  url?: string;
};
export type Resume = {
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  skills: { label: string; value: string }[];
  experience: {
    company: string;
    title: string;
    period: string;
    bullets: string[];
  }[];
  projects: ResumeProject[];
};

const team = {
  company: "Team Bhariya",
  title: "Project Lead / Full-Stack Engineer",
  period: "2026–Present",
};
const geek = {
  company: "Geek Tech Solutions",
  title: "Project Lead / Full-Stack Engineer",
  period: "2025–2026",
};
const apprentice = {
  company: "Geek Tech Solutions",
  title: "Apprentice Full-Stack Engineer",
  period: "2025",
};
const intern = {
  company: "Yojana Solutions",
  title: "React Native Developer Intern",
  period: "2024–2025",
};
const teaching = {
  company: "Access Academy",
  title: "Computer Science Tutor & Coordinator",
  period: "2022–Present",
  bullets: [
    "Teach computer science and programming, coordinate educational activities, and contribute to website and digital operations.",
  ],
};

const gadi: ResumeProject = {
  name: "GadiBazar — Vehicle Marketplace",
  stack: "Express · Prisma · PostgreSQL · AWS EC2 · Docker",
  url: profile.website,
  bullets: [
    "Built vehicle listings, account verification, approval, auction, enquiry, and transaction-administration workflows.",
    "Deployed an EC2 Ubuntu stack with Docker Compose, Nginx, PostgreSQL, and MinIO; implemented GitHub Actions deployment using AWS IAM/OIDC, request logging, and backup tooling. The deployed infrastructure is staging-named.",
  ],
};
const ghost: ResumeProject = {
  name: "GhostTag — Temporary Social Rooms",
  stack: "React Native · Expo · NestJS · PostgreSQL · Redis",
  url: "https://github.com/surajguvaju079/ghosttag",
  bullets: [
    "Developing an Expo app and NestJS API for temporary rooms, memberships, and real-time social interactions.",
    "Use Prisma-backed persistent state, Redis, Socket.IO, shared TypeScript contracts, and background lifecycle processing. Personal project in development.",
  ],
};
const bus: ResumeProject = {
  name: "Smart Bus — Real-Time Tracking & ETA",
  stack: "Node.js · Socket.IO · Redis Streams · PostgreSQL · Python",
  url: "https://github.com/surajguvaju079/smart-bus-backend",
  bullets: [
    "Built room-based live tracking, Redis event processing, and batched PostgreSQL location writes with throttled passenger updates.",
    "Integrated a Python/FastAPI ETA service using a Random Forest regressor. Academic implementation; no commercial ML performance is claimed.",
  ],
};
const cms: ResumeProject = {
  name: "Vyomnix CMS — Multi-Tenant Content Platform",
  stack: "Express · MongoDB · GraphQL · Docker · GitHub Actions",
  url: profile.website,
  bullets: [
    "Developed tenant-scoped content and publishing workflows, media handling, and public content delivery.",
    "Added readiness/liveness checks, request IDs, integration checks, and a database backup/restore rehearsal in CI. Project in development.",
  ],
};
const gov: ResumeProject = {
  name: "GovAssist Nepal — Document Intelligence",
  stack: "Next.js · Python · FastAPI · SQLite",
  url: "https://github.com/surajguvaju079/gov-assist-frontend",
  bullets: [
    "Built English/Nepali citizen workflows, authenticated document administration, PDF indexing, and answers with original passages and page references.",
    "The academic MVP runs an explicitly labelled lexical/extractive baseline; optional local model integrations are separate adapters.",
  ],
};
const websites: ResumeProject = {
  name: "Client Websites — NipponBashi, Standard Interior & Trailmaker",
  stack: "Next.js · React · TypeScript · Responsive UI · SEO",
  url: `${profile.website}/#projects`,
  bullets: [
    "Shipped responsive websites for a language institute, an interior design studio, and an education consultancy, including service content, navigation, enquiry interactions, and search metadata.",
  ],
};
const workshop: ResumeProject = {
  name: "Pocket Workshop — Android Puzzle Game",
  stack: "Godot · GDScript · Android · AdMob",
  url: "https://github.com/surajguvaju079/pocket-workshop",
  bullets: [
    "Built a portrait routing puzzle with a 300-stage campaign, local progression, saved onboarding, and optional rewarded-ad hint credits.",
    "Added route-validation scripts and Android build/release documentation. Personal project in release preparation.",
  ],
};

export const resumes: Record<ResumeRole, Resume> = {
  "app-developer": {
    title: "App Developer",
    shortTitle: "App developer",
    subtitle: "React Native · Expo · Native Android",
    summary:
      "Mobile and full-stack engineer building React Native/Expo applications for logistics, construction marketplaces, and restaurant operations. Experienced with messaging, push notifications, deep linking, EAS releases, offline-first synchronization, and Kotlin-based Android hardware integration. Contributes across mobile UI, typed APIs, backend workflows, code review, and technical mentoring.",
    skills: [
      {
        label: "Mobile",
        value:
          "React Native, Expo, Expo Router, EAS Build/Update, Android App Links, push notifications",
      },
      {
        label: "Languages & UI",
        value: "TypeScript, JavaScript, Kotlin, React, Next.js, Tailwind CSS",
      },
      {
        label: "Integration & data",
        value:
          "REST APIs, oRPC, Socket.IO, Node.js, Express, NestJS, SQLite, PostgreSQL, MongoDB",
      },
      {
        label: "Engineering",
        value:
          "Offline synchronization, queued operations, thermal printing, barcode workflows, Git, Docker",
      },
    ],
    experience: [
      {
        ...team,
        bullets: [
          "Lead mobile, backend, and web contributions to a live logistics platform using React Native/Expo, Express, MongoDB, and Next.js.",
          "Implemented Android App Links, OTP/password-reset navigation, version enforcement, and EAS build/update release workflows.",
          "Worked on push-notification reliability, order-status flows, and invoice generation and storage.",
        ],
      },
      {
        ...geek,
        bullets: [
          "Developed offline-first POS coordination with cursor/delta updates, queued operations, and real-time ordering.",
          "Built Kotlin-based Android thermal-printer and barcode integrations, interactive floor/table layouts, and QR ordering workflows.",
          "Mentored interns, reviewed code, participated in technical interviews, and coordinated product delivery.",
        ],
      },
      {
        ...apprentice,
        bullets: [
          "Built frontend and full-stack restaurant-software features, progressing into synchronization and hardware-integration responsibilities.",
        ],
      },
      {
        ...intern,
        bullets: [
          "Contributed to the Sajilo Nirman construction-materials marketplace app using React Native.",
          "Implemented paginated messaging history, reply navigation, reactions, and attachments; integrated typed oRPC APIs and supported Android builds.",
        ],
      },
      teaching,
    ],
    projects: [ghost, workshop, bus],
  },
  "backend-developer": {
    title: "Backend Developer",
    shortTitle: "Backend developer",
    subtitle: "Node.js · Data workflows · Real-time systems",
    summary:
      "Backend and full-stack engineer working with Node.js, Express, NestJS, PostgreSQL, Prisma, MongoDB, and Redis. Builds authenticated APIs and operational workflows for logistics, marketplaces, restaurant systems, and real-time applications. Hands-on with synchronization, background processing, structured logging, database backups, and Docker-based delivery.",
    skills: [
      {
        label: "Languages & APIs",
        value:
          "TypeScript, JavaScript, SQL, Python, Node.js, Express, NestJS, REST, Socket.IO",
      },
      {
        label: "Data",
        value:
          "PostgreSQL, Prisma, MongoDB, Redis, SQLite, cursor/delta synchronization, background jobs",
      },
      {
        label: "Reliability",
        value:
          "Authentication, role permissions, request logging, request IDs, centralized errors, database backups",
      },
      {
        label: "Delivery",
        value:
          "Docker, Docker Compose, Nginx, AWS EC2, S3-compatible storage, GitHub Actions, Linux, Git",
      },
    ],
    experience: [
      {
        ...team,
        bullets: [
          "Lead engineering contributions across Express/MongoDB APIs, a React Native app, and Next.js administration for a live logistics platform.",
          "Delivered order-status controls, invoice generation/storage, promotions, and administrative features.",
          "Improved backend query behavior and operational workflows; worked on notification reliability and mobile release delivery.",
        ],
      },
      {
        ...geek,
        bullets: [
          "Designed offline-first POS data coordination using cursor/delta synchronization and queued operations.",
          "Developed real-time ordering and local/remote workflows for restaurant operations, alongside Android printing and barcode integration.",
          "Reviewed code, mentored interns, contributed to technical interviews, and coordinated delivery.",
        ],
      },
      {
        ...apprentice,
        bullets: [
          "Developed frontend and full-stack restaurant-software features, progressing into synchronization and operational workflows.",
        ],
      },
      {
        ...intern,
        bullets: [
          "Integrated typed oRPC APIs for the Sajilo Nirman React Native app; implemented paginated messaging, replies, reactions, and attachments.",
        ],
      },
      teaching,
    ],
    projects: [gadi, bus, ghost],
  },
  "full-stack-developer": {
    title: "Full-Stack Developer",
    shortTitle: "Full-stack developer",
    subtitle: "Web · Mobile · Backend · Delivery",
    summary:
      "Full-stack software engineer and project lead delivering logistics, marketplace, restaurant POS, and mobile products. Works across React/Next.js, React Native/Expo, Node.js, relational and document databases, and Docker-based infrastructure. Experienced with offline-first synchronization, real-time workflows, native Android integrations, code review, and mentoring.",
    skills: [
      {
        label: "Languages",
        value: "TypeScript, JavaScript, Python, Kotlin, SQL",
      },
      {
        label: "Web & mobile",
        value:
          "React, Next.js, React Native, Expo, Expo Router, Tailwind CSS, EAS Build/Update",
      },
      {
        label: "Backend & data",
        value:
          "Node.js, Express, NestJS, REST, Socket.IO, PostgreSQL, Prisma, MongoDB, Redis, SQLite",
      },
      {
        label: "Cloud & delivery",
        value:
          "AWS EC2, Docker Compose, Nginx, GitHub Actions, IAM/OIDC, S3-compatible storage, Linux",
      },
    ],
    experience: [
      {
        ...team,
        bullets: [
          "Lead engineering contributions across a React Native/Expo app, Node.js/Express APIs, MongoDB, and Next.js administration for a live logistics platform.",
          "Delivered order-status controls, invoices, promotions, and administrative features; improved backend queries and operational workflows.",
          "Implemented Android App Links, OTP/password-reset navigation, version enforcement, and EAS release workflows; worked on notification reliability.",
        ],
      },
      {
        ...geek,
        bullets: [
          "Built Lenden POS workflows with offline-first synchronization, cursor/delta updates, queued operations, and real-time ordering.",
          "Developed Kotlin thermal-printer/barcode integrations, interactive floor/table layouts, and QR ordering experiences.",
          "Mentored interns, reviewed code, contributed to technical interviews, and coordinated product delivery.",
        ],
      },
      {
        ...apprentice,
        bullets: [
          "Developed frontend and full-stack restaurant-software features, progressing into synchronization, hardware, and operational responsibilities.",
        ],
      },
      {
        ...intern,
        bullets: [
          "Contributed messaging, paginated history, reply navigation, reactions, and attachments to Sajilo Nirman; integrated typed oRPC APIs and supported Android builds.",
        ],
      },
      teaching,
    ],
    projects: [gadi, gov, websites],
  },
  "devops-engineer": {
    title: "DevOps Engineer",
    shortTitle: "DevOps engineer",
    subtitle: "Application delivery · Linux · Containers",
    summary:
      "Software engineer with hands-on application deployment and delivery experience across AWS EC2, Ubuntu, Docker Compose, Nginx, GitHub Actions, IAM/OIDC, and S3-compatible storage. Builds the application workflows behind deployments, including structured logging, request tracing, PostgreSQL backups, mobile releases, and operational documentation. Brings backend context to infrastructure and release work.",
    skills: [
      {
        label: "Infrastructure",
        value:
          "AWS EC2, Ubuntu/Linux, Docker, Docker Compose, Nginx, S3-compatible storage, MinIO",
      },
      {
        label: "Delivery & identity",
        value:
          "GitHub Actions, CI/CD, AWS IAM/OIDC deployment, EAS Build/Update, Git",
      },
      {
        label: "Operations",
        value:
          "Structured logs, request IDs, health checks, PostgreSQL backup tooling, restore rehearsals",
      },
      {
        label: "Application context",
        value:
          "TypeScript, JavaScript, Python, Node.js, Express, PostgreSQL, MongoDB, Redis",
      },
    ],
    experience: [
      {
        ...team,
        bullets: [
          "Contribute across the mobile, backend, and web components of a live logistics platform, with responsibility for release-related application workflows.",
          "Implemented EAS build/update delivery, Android App Links, version enforcement, and OTP/password-reset navigation.",
          "Worked on notification reliability, backend query behavior, invoice storage, and operational administration.",
        ],
      },
      {
        ...geek,
        bullets: [
          "Developed POS synchronization and queued-operation workflows for unreliable network conditions.",
          "Built Android hardware integrations and real-time ordering; coordinated product delivery, code review, and technical mentoring.",
        ],
      },
      {
        ...apprentice,
        bullets: [
          "Built frontend and full-stack restaurant-software features, progressing into synchronization and operational workflows.",
        ],
      },
      {
        ...intern,
        bullets: [
          "Integrated typed APIs and supported Android builds for the Sajilo Nirman marketplace app.",
        ],
      },
      teaching,
    ],
    projects: [gadi, cms, bus],
  },
};

export const education = [
  {
    qualification: "B.E., Computer Engineering",
    institution:
      "Kathford International College of Engineering & Management, Tribhuvan University",
    detail: "2023–2027 (expected)",
  },
  {
    qualification: "+2 Science",
    institution: "Bridgewater International College",
    detail: "GPA: 3.7/4.0",
  },
  {
    qualification: "SEE",
    institution: "Oxford Practical English School",
    detail: "GPA: 4.0/4.0",
  },
];

export function resumeFilename(role: ResumeRole) {
  return `Suraj-Guvaju-${role
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("-")}-CV.pdf`;
}
export function isResumeRole(value: string): value is ResumeRole {
  return resumeRoles.includes(value as ResumeRole);
}
