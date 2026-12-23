import type { ProjectScreenshot } from "@/components/ProjectGallery";

export const profile = {
  name: "Suraj Guvaju",
  role: "Full-Stack Software Engineer",
  location: "Kathmandu, Nepal",
  email: "surajguvaju0@gmail.com",
  phone: "+977 9841951005",
  website: "https://surajguvaju.com.np",
  github: "https://github.com/surajguvaju079",
  linkedin: "https://www.linkedin.com/in/surajguvaju",
};

export const disciplines = [
  "All work",
  "Full-stack",
  "Mobile",
  "Backend & DevOps",
  "Web",
  "Experiments",
] as const;
export type Discipline = (typeof disciplines)[number];
export type Project = {
  slug: string;
  name: string;
  category: string;
  disciplines: Discipline[];
  summary: string;
  role: string;
  status: string;
  releaseState?: "live" | "deployed" | "development" | "academic";
  stack: string[];
  screenshots?: ProjectScreenshot[];
  linkLabel?: string;
  image?: string;
  secondaryImage?: string;
  imageAlt?: string;
  imageNote?: string;
  theme: string;
  featured?: boolean;
  link?: string;
  source?: string;
  context: string;
  contributions: string[];
  decision: string;
  scope: string;
};

const projectCatalog: Project[] = [
  {
    slug: "team-bhariya",
    name: "Team Bhariya",
    category: "Logistics platform",
    disciplines: ["Full-stack", "Mobile", "Backend & DevOps"],
    featured: true,
    summary:
      "From a pickup request to the final invoice. Mobile, web, and backend engineering for a working logistics platform.",
    role: "Project Lead / Full-Stack Engineer",
    status: "Professional work · Live platform",
    releaseState: "live",
    stack: ["React Native", "Expo", "Next.js", "Express", "MongoDB"],
    theme: "bhariya",
    context:
      "A logistics product connects customers, transport operators, vehicle owners, and drivers. The engineering work spans an Expo mobile app, a Next.js web workspace, and an Express API backed by MongoDB.",
    contributions: [
      "Implemented mobile order workflows, Android App Links, OTP and password-reset navigation, and version enforcement.",
      "Worked on push-notification reliability and EAS build/update releases.",
      "Delivered order-status controls, invoice generation and storage, promotions, and administrative features.",
      "Contributed to backend queries and operational workflows across the mobile and web clients.",
    ],
    decision:
      "Delivery work has to account for the whole journey: a notification must open the right screen, the screen must show the current order, and the server must enforce the permitted status change.",
    scope:
      "Professional team contribution. This case study describes my engineering responsibilities; it does not claim sole ownership of the platform or its design.",
    screenshots: [
      {
        src: "/projects/bhariya-live.png",
        alt: "Team Bhariya live logistics website",
        width: 1440,
        height: 1000,
        kind: "web",
      },
      {
        src: "/projects/bhariya-wallet.png",
        alt: "Team Bhariya mobile wallet with balances hidden",
        width: 343,
        height: 744,
        kind: "mobile",
      },
      {
        src: "/projects/bhariya-loads.png",
        alt: "Team Bhariya mobile load details with pickup, destination, and freight actions",
        width: 343,
        height: 747,
        kind: "mobile",
      },
      {
        src: "/projects/bhariya-dashboard.png",
        alt: "Team Bhariya emulator freight dashboard with available loads",
        width: 472,
        height: 1123,
        kind: "mobile",
      },
    ],
    link: "https://www.teambhariya.com",
    imageNote:
      "Fresh public website capture and owner-supplied mobile screenshots. Wallet balances are hidden. The freight dashboard is an emulator capture.",
  },
  {
    slug: "gadibazar",
    name: "GadiBazar",
    category: "Vehicle marketplace",
    disciplines: ["Full-stack", "Mobile", "Backend & DevOps"],
    featured: true,
    summary:
      "Vehicle listings, verification, auctions, and exchanges—with the backend and deployment work to support them.",
    role: "Backend & Deployment Engineering",
    status: "Deployed project · Staging infrastructure",
    releaseState: "deployed",
    stack: [
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "AWS EC2",
    ],
    image: "/projects/gadibazar-live.png",
    imageAlt: "GadiBazar deployed vehicle marketplace website",
    imageNote: "Fresh public website capture of the deployed marketplace.",
    theme: "gadibazar",
    context:
      "GadiBazar brings vehicle discovery, account verification, listing approval, bidding, and exchange negotiation into a connected administrative workflow.",
    contributions: [
      "Built Express and Prisma workflows for vehicle records, verification, enquiries, auctions, and transaction administration.",
      "Implemented protected document access, revocable sessions, and role-specific permissions.",
      "Deployed Docker Compose, Nginx, PostgreSQL, and MinIO on an AWS EC2 Ubuntu environment.",
      "Implemented GitHub Actions deployment with AWS IAM/OIDC, structured request logging, request IDs, and PostgreSQL backup tooling.",
    ],
    decision:
      "The vehicle record is shared across review, sale, exchange, and transaction workflows. Ownership and verification are enforced in the API rather than inferred from what the interface displays.",
    scope:
      "The deployed environment uses staging-named infrastructure. Transaction tracking records agreements and payment status; online payment collection and government ownership transfer are separate processes.",
    link: "https://gadibazar.vyomnix.com",
  },
  {
    slug: "ghosttag",
    name: "GhostTag",
    category: "Temporary social rooms",
    disciplines: ["Full-stack", "Mobile", "Backend & DevOps"],
    featured: true,
    summary:
      "A mobile-first social app built around temporary rooms, short conversations, and a deliberately small public identity.",
    role: "Personal project · Mobile & Backend",
    status: "Android app · Google Play",
    releaseState: "live",
    stack: [
      "React Native",
      "Expo",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Socket.IO",
    ],
    theme: "ghosttag",
    source: "https://github.com/surajguvaju079/ghosttag",
    link: "https://play.google.com/store/apps/details?id=com.ghosttag&hl=en-US",
    context:
      "GhostTag explores temporary social interaction without a permanent public profile or follower graph. The repository contains an Expo client, a NestJS API, and shared TypeScript contracts.",
    contributions: [
      "Developed temporary-room, membership, and real-time messaging workflows across the mobile app and API.",
      "Used PostgreSQL and Prisma for authoritative state, with Redis and BullMQ for temporary state and background work.",
      "Documented room lifecycle, authorization, messaging safety, notifications, and release readiness.",
      "Kept mobile and backend contracts in shared packages within a pnpm workspace.",
    ],
    decision:
      "Room expiration is based on persisted timestamps and background processing. A temporary conversation still needs server-side membership checks, reporting, and clear retention rules.",
    scope:
      "Personal mobile app. The Android screenshots show room joining, current rooms, and a conversation.",
    screenshots: [
      {
        src: "/projects/ghosttag-join.jpeg",
        alt: "GhostTag mobile join-room screen",
        width: 738,
        height: 1600,
        kind: "mobile",
      },
      {
        src: "/projects/ghosttag-rooms.jpeg",
        alt: "GhostTag mobile list of current rooms and sharing controls",
        width: 738,
        height: 1600,
        kind: "mobile",
      },
      {
        src: "/projects/ghosttag-chat.jpeg",
        alt: "GhostTag mobile room conversation and message composer",
        width: 720,
        height: 1600,
        kind: "mobile",
      },
    ],
    linkLabel: "View on Google Play",
    imageNote:
      "Android app screenshots supplied by the project owner: joining a room, room list, and chat.",
  },
  {
    slug: "govassist",
    name: "GovAssist Nepal",
    category: "Document intelligence",
    disciplines: ["Full-stack", "Backend & DevOps", "Experiments"],
    featured: true,
    summary:
      "Government-document search in English and Nepali, with answers that point back to the original PDF page.",
    role: "Academic project · Full-stack",
    status: "Working MVP · Local baseline",
    releaseState: "development",
    stack: ["Next.js", "Python", "FastAPI", "SQLite", "PDF extraction"],
    image: "/projects/govassist.webp",
    imageAlt: "GovAssist Nepal document-intelligence citizen workspace",
    imageNote:
      "Local frontend preview with an empty document library. No running document service or model inference is implied by this capture.",
    theme: "govassist",
    source: "https://github.com/surajguvaju079/gov-assist-frontend",
    context:
      "An academic government-document intelligence MVP with an English/Nepali citizen workspace, document administration, and evidence-backed answers.",
    contributions: [
      "Built persistent sign-in and server-enforced administrator permissions.",
      "Implemented PDF upload, page-preserving extraction, indexing, retry, deletion, and document search.",
      "Returned document titles, page numbers, and original passages with answers.",
      "Added personal question history, feedback, service guides, bookmarks, and preparation checklists.",
    ],
    decision:
      "The default mode uses a lightweight lexical/extractive baseline and identifies that mode. Optional model adapters are kept separate so the interface does not imply that an unconfigured model is running.",
    scope:
      "Academic MVP. BGE-M3, ChromaDB, PaddleOCR, and Qwen are configurable adapters, not bundled or verified production deployments.",
  },
  {
    slug: "classora",
    name: "Classora",
    category: "School management",
    disciplines: ["Full-stack", "Web"],
    featured: true,
    summary:
      "Separate workspaces for teachers, students, guardians, and administrators—connected by the same school records.",
    role: "Personal project · Full-stack",
    status: "Local application · Demonstration data",
    releaseState: "development",
    stack: ["React", "Express", "SQLite", "Vite"],
    image: "/projects/classora.webp",
    imageAlt:
      "Classora teacher dashboard with fictional school demonstration data",
    imageNote:
      "Local teacher workspace using fictional demonstration accounts and records.",
    theme: "classora",
    source: "https://github.com/surajguvaju079/academic-team-match",
    context:
      "A school management application with role-specific workspaces for attendance, homework, feedback, marksheets, report cards, and weekly routines. It extends the earlier Academic TeamMatch project.",
    contributions: [
      "Built administrator, teacher, student, and guardian workflows around shared school records.",
      "Added class attendance, assignments, marksheets, report cards, and routines.",
      "Used persistent SQLite storage for a local setup without a separate database server.",
      "Preserved earlier TeamMatch records through additive schema changes.",
    ],
    decision:
      "School access follows enrolments and teaching assignments. A login alone does not grant access to a class, and guardian access is tied to the linked student.",
    scope:
      "Local application. Screenshots contain fictional demonstration identities and results. The source repository retains its original academic-team-match name.",
  },
  {
    slug: "pocket-workshop",
    name: "Pocket Workshop",
    category: "Android puzzle game",
    disciplines: ["Mobile", "Experiments"],
    featured: true,
    summary:
      "Route materials, repair objects, and restore a small town. A portrait Android puzzle game, now available on Google Play.",
    role: "Personal project · Game development",
    status: "Live on Google Play",
    releaseState: "live",
    stack: ["Godot", "GDScript", "Android", "AdMob"],
    theme: "workshop",
    source: "https://github.com/surajguvaju079/pocket-workshop",
    context:
      "A portrait puzzle game in Godot where players connect material sources to targets through processing machines, then use completed repairs to restore a town.",
    contributions: [
      "Built route drawing, rotation, erasing, machine recipes, and animated material flows.",
      "Developed a 300-stage campaign, saved onboarding, local progression, milestones, and a project gallery.",
      "Integrated earned hints and optional rewarded-ad credits with saved state.",
      "Added route-validation scripts and documented Android builds and release preparation.",
    ],
    decision:
      "Hints cost earned coins or completed-ad credits. An unavailable or cancelled ad grants nothing, and earning a credit does not automatically spend it.",
    scope:
      "Personal Android puzzle game, available on Google Play. These screenshots show town progression and decoration in desktop test builds.",
    screenshots: [
      {
        src: "/projects/pocket-workshop-gameplay.png",
        alt: "Pocket Workshop Garden gate puzzle with material routes and processing stations",
        width: 432,
        height: 901,
        kind: "mobile",
      },
      {
        src: "/projects/pocket-workshop-town.png",
        alt: "Pocket Workshop town progression and repair menu in a desktop test build",
        width: 510,
        height: 1015,
        kind: "mobile",
      },
      {
        src: "/projects/pocket-workshop-decorate.png",
        alt: "Pocket Workshop town decoration collection in a desktop test build",
        width: 511,
        height: 1020,
        kind: "mobile",
      },
    ],
    link: "https://play.google.com/store/apps/details?id=com.pocketworkshop.game",
    linkLabel: "Get it on Google Play",
    imageNote:
      "Town progression and decoration screenshots supplied by the owner from desktop test builds. Pocket Workshop is now live on Google Play.",
  },
  {
    slug: "lenden-pos",
    name: "Lenden POS",
    category: "Restaurant operations",
    disciplines: ["Full-stack", "Mobile", "Backend & DevOps"],
    summary:
      "Offline-first restaurant workflows, delta synchronization, and Kotlin integrations for thermal printing and barcodes.",
    role: "Project Lead / Full-Stack Engineer · Geek Tech Solutions",
    status: "Professional work",
    stack: ["React Native", "Node.js", "SQLite", "Kotlin", "Real-time sync"],
    theme: "lenden",
    context:
      "Restaurant software needs to keep taking orders when a connection becomes unreliable and connect digital workflows to local printing hardware.",
    contributions: [
      "Designed offline-first coordination with cursor/delta synchronization and queued operations.",
      "Worked on real-time ordering and interactive floor and table layouts.",
      "Developed Kotlin-based Android thermal-printer and barcode workflows.",
      "Contributed to QR ordering, code review, intern mentoring, and product delivery.",
    ],
    decision:
      "The local and remote states need an explicit synchronization contract. Queued changes and delta updates make reconnecting a normal part of the workflow.",
    scope:
      "Professional work described in the supplied master CV. Private source and client screens are not published here.",
  },
  {
    slug: "vyomnix-cms",
    name: "Vinyas (Vyomnix CMS)",
    category: "Multi-tenant content platform",
    disciplines: ["Full-stack", "Mobile", "Backend & DevOps"],
    summary:
      "Tenant-scoped content administration, publishing workflows, and public content delivery across web and mobile clients.",
    role: "Full-stack project",
    status: "Live website · Web + mobile CMS",
    releaseState: "live",
    stack: [
      "Next.js",
      "React Native",
      "Express",
      "MongoDB",
      "GraphQL",
      "Docker",
    ],
    theme: "cms",
    context:
      "A content platform with web and mobile administration, tenant-specific content types, draft and publishing workflows, and public demo websites.",
    contributions: [
      "Developed tenant-scoped content, media, administration, and public GraphQL delivery.",
      "Built content templates and web/mobile editorial workflows.",
      "Added health endpoints, request IDs, query limits, and an integration-test stack.",
      "Documented coordinated database/object-storage backup and restore; added a backup rehearsal script to CI.",
    ],
    decision:
      "Content metadata and uploaded media must be recoverable together. A database-only backup cannot restore the files referenced by the content records.",
    scope:
      "Vinyas is the CMS by Vyomnix, with a web workspace and mobile content administration. Screenshots show a demonstration school workspace.",
    screenshots: [
      {
        src: "/projects/vinyas-live.png",
        alt: "Vinyas live CMS website and publishing platform",
        width: 1440,
        height: 1000,
        kind: "web",
      },
      {
        src: "/projects/vinyas-web.png",
        alt: "Vinyas web CMS overview with content models, enquiries, and publishing tools",
        width: 1887,
        height: 948,
        kind: "web",
      },
      {
        src: "/projects/vinyas-home.png",
        alt: "Vinyas mobile home with website preview, content statistics, and quick actions",
        width: 343,
        height: 720,
        kind: "mobile",
      },
      {
        src: "/projects/vinyas-content.png",
        alt: "Vinyas mobile content studio listing website content models",
        width: 343,
        height: 718,
        kind: "mobile",
      },
      {
        src: "/projects/vinyas-notices.png",
        alt: "Vinyas mobile notices with draft and published announcements",
        width: 340,
        height: 715,
        kind: "mobile",
      },
    ],
    link: "https://vinyas.vyomnix.com",
    linkLabel: "Explore Vinyas",
    imageNote:
      "Live website capture plus owner-supplied web workspace and mobile screenshots of Demo School: overview, content models, and notices.",
  },
  {
    slug: "smart-bus",
    name: "Smart Bus",
    category: "Real-time vehicle tracking",
    disciplines: ["Mobile", "Backend & DevOps", "Experiments"],
    summary:
      "GPS events through Socket.IO and Redis, batched location storage, and an academic Python ETA service.",
    role: "Academic project · Backend & Mobile",
    status: "Academic implementation",
    releaseState: "academic",
    stack: [
      "Node.js",
      "Socket.IO",
      "Redis Streams",
      "PostgreSQL",
      "FastAPI",
      "Docker",
    ],
    theme: "smartbus",
    source: "https://github.com/surajguvaju079/smart-bus-backend",
    context:
      "A real-time bus-tracking project connecting driver locations to passenger updates, with a separate Python/FastAPI ETA experiment.",
    contributions: [
      "Built authentication, driver and trip APIs, Swagger documentation, and room-based tracking.",
      "Routed GPS pings through Redis Streams and a consumer worker before batched PostgreSQL writes.",
      "Throttled passenger broadcasts to avoid forwarding every incoming GPS event.",
      "Integrated an academic ETA service using a Random Forest regressor.",
    ],
    decision:
      "The socket transport does not write every location directly to the database. A stream and worker separate ingestion, persistence, and passenger updates.",
    scope:
      "Academic project, including the ETA model. No commercial ML performance or production scale is claimed.",
    screenshots: [
      {
        src: "/projects/smart-bus-route.png",
        alt: "Smart Bus Android emulator showing a Kathmandu bus route and stops",
        width: 395,
        height: 939,
        kind: "mobile",
      },
      {
        src: "/projects/smart-bus-tracking.png",
        alt: "Smart Bus mobile map with vehicle speed, next stop, and estimated arrival times",
        width: 391,
        height: 872,
        kind: "mobile",
      },
      {
        src: "/projects/smart-bus-profile.png",
        alt: "Smart Bus driver profile and account settings in an Android emulator",
        width: 398,
        height: 839,
        kind: "mobile",
      },
    ],
    imageNote:
      "Android route and vehicle-tracking screenshots supplied by the project owner.",
  },
  {
    slug: "sajilo-nirman",
    name: "Sajilo Nirman",
    category: "Construction marketplace",
    disciplines: ["Mobile"],
    summary:
      "Mobile marketplace contributions, including messaging, paginated history, reactions, and attachments.",
    role: "React Native Developer Intern · Yojana Solutions",
    status: "Live website · Mobile team contribution",
    releaseState: "live",
    stack: ["React Native", "TypeScript", "oRPC", "Android"],
    theme: "sajilo",
    link: "https://sajilonirman.com",
    context:
      "A construction-materials marketplace mobile application. My internship work focused on messaging interactions and typed API integration.",
    contributions: [
      "Implemented messaging UX with paginated history and reply navigation.",
      "Worked on reactions and attachments.",
      "Integrated typed oRPC APIs and supported Android builds.",
    ],
    decision:
      "Messaging needs to preserve context when a reply points into older history. Pagination and reply navigation have to work together.",
    scope:
      "Internship contribution described in the supplied master CV. Source access belongs to the project organization.",
    screenshots: [
      {
        src: "/projects/sajilo-nirman-live.png",
        alt: "Sajilo Nirman live construction marketplace website",
        width: 1440,
        height: 1000,
        kind: "web",
      },
      {
        src: "/projects/sajilo-home.png",
        alt: "Sajilo Nirman mobile marketplace with product search and building material categories",
        width: 362,
        height: 793,
        kind: "mobile",
      },
      {
        src: "/projects/sajilo-product.png",
        alt: "Sajilo Nirman mobile product detail with seller messaging and quotation actions",
        width: 366,
        height: 870,
        kind: "mobile",
      },
      {
        src: "/projects/sajilo-messages.png",
        alt: "Sajilo Nirman mobile messaging inbox and product recommendations",
        width: 515,
        height: 1101,
        kind: "mobile",
      },
    ],
    imageNote:
      "Mobile marketplace, product detail, and messaging screenshots supplied by the project owner. My contribution focused on messaging and API integration.",
  },
  {
    slug: "nipponbashi",
    name: "NipponBashi",
    category: "Japanese language institute",
    disciplines: ["Web"],
    summary:
      "A responsive institute website with course pathways, enquiry flows, and search metadata.",
    role: "Client website · Next.js",
    status: "Shipped website",
    releaseState: "live",
    stack: ["Next.js", "TypeScript", "CSS", "SEO"],
    image: "/projects/nipponbashi-live.png",
    imageAlt: "NipponBashi Japanese language institute website",
    theme: "nipponbashi",
    source: "https://github.com/surajguvaju079/nipponbashi",
    link: "https://nipponbashi.com.np",
    context:
      "A website for a Japanese language institute, presenting courses, study and employment preparation pathways, and contact information.",
    contributions: [
      "Migrated and refined the Next.js site, navigation, hydration behavior, and search metadata.",
      "Built responsive course and pathway content with clear enquiry topics.",
      "Implemented validated enquiry drafts that visitors send through their email application.",
    ],
    decision:
      "Course availability, prices, and intake dates are confirmed with the institute. The enquiry flow gives visitors a useful next step without inventing current offers.",
    scope:
      "Client website. An email draft is opened locally; the site does not claim to send or store an enquiry on a server.",
  },
  {
    slug: "standard-interior",
    name: "Standard Interior",
    category: "Interior design website",
    disciplines: ["Web"],
    summary:
      "A responsive website that puts the studio’s interior services and project photography first.",
    role: "Client website · Next.js",
    status: "Shipped website",
    releaseState: "live",
    stack: ["Next.js", "TypeScript", "Responsive UI", "SEO"],
    image: "/projects/standard-interior-live.png",
    imageAlt: "Standard Interior website showcasing its interior design work",
    theme: "interior",
    source: "https://github.com/surajguvaju079/standard-interior",
    link: "https://standardinterior.com.np",
    context:
      "A website presenting an interior design company’s services, projects, and company information.",
    contributions: [
      "Built responsive service, project, and company pages.",
      "Implemented search metadata and page structure around the studio’s content.",
    ],
    decision:
      "The studio’s work provides the visual substance. Layout and navigation help visitors find relevant services and projects.",
    scope:
      "Client website contribution. Photography and business content belong to the studio.",
  },
  {
    slug: "trailmaker",
    name: "Trailmaker Consultancy",
    category: "Education consultancy website",
    disciplines: ["Web"],
    summary:
      "A Next.js website for education services and destinations, with responsive layouts and SEO metadata.",
    role: "Client website · Next.js",
    status: "Shipped website",
    releaseState: "live",
    stack: ["Next.js", "React", "Responsive UI", "SEO"],
    theme: "trailmaker",
    source: "https://github.com/surajguvaju079/trailmaker-consultancy",
    link: "https://www.trailmakerchadanichowk.com.np",
    context:
      "A consultancy website organizing services and study destinations for prospective students.",
    contributions: [
      "Built responsive service and destination pages.",
      "Implemented website metadata and contact interactions.",
    ],
    decision:
      "Organizing information by service and destination helps visitors arrive at a relevant enquiry without reading every page.",
    scope:
      "Client website described in the supplied master CV and local repository.",
    screenshots: [
      {
        src: "/projects/trailmaker-live.png",
        alt: "Trailmaker Consultancy live education consultancy website",
        width: 1440,
        height: 1000,
        kind: "web",
      },
    ],
    imageNote: "Fresh capture of the deployed Trailmaker Consultancy website.",
  },
  {
    slug: "vehicle-data-mining",
    name: "Used Vehicle Data Mining",
    category: "Data science study",
    disciplines: ["Experiments"],
    summary:
      "Regression, classification, clustering, and association analysis on a reproducible 50,000-listing sample.",
    role: "Academic project · Python",
    status: "Academic study",
    releaseState: "academic",
    stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
    theme: "data",
    source: "https://github.com/surajguvaju079/data-mining-used-vehicle",
    context:
      "A university data-mining project using a reproducible sample from a public used-car dataset, with separate train and test partitions.",
    contributions: [
      "Created data preparation and exploratory analysis workflows.",
      "Explored price regression, price-category classification, clustering, and association rules.",
      "Documented dataset provenance, sampling, and experimental evaluation.",
    ],
    decision:
      "A fixed sample and explicit train/test split make comparisons repeatable. The public US dataset is not presented as evidence about Nepal’s vehicle market.",
    scope:
      "Academic analysis. No production prediction service or commercial accuracy claim is implied.",
  },
];

// Deployed work comes first in every discipline filter and in case-study navigation.
const isDeployed = (project: Project) =>
  project.releaseState === "live" || project.releaseState === "deployed";
export const projects: Project[] = [...projectCatalog].sort(
  (a, b) => Number(isDeployed(b)) - Number(isDeployed(a))
);

export const experiments = [
  ["Tiny Factory", "Godot factory-building game", "tiny-factory"],
  [
    "WhiteSync",
    "Collaborative whiteboard experiment · early stage",
    "whitesync",
  ],
  [
    "Driver Churn",
    "Random Forest classification study",
    "predict-driver-churn",
  ],
  [
    "Driver Earnings",
    "Regression and clustering experiments",
    "predict-driver-earning",
  ],
  ["House Prices", "Multiple linear regression study", "predict-house-prices"],
  [
    "Random Forest Classifier",
    "Classification and model-serving exercises",
    "random-forest-classifier",
  ],
  ["Data Mining Labs", "University notebooks and reports", "data-mininig-labs"],
  ["Java RMI", "Distributed programming exercise", "rmi-java"],
];

export const experience = [
  {
    company: "Team Bhariya",
    role: "Project Lead / Full-Stack Engineer",
    period: "2026 — Present",
    description:
      "Mobile, backend, and web engineering for a live logistics platform. Order workflows, notifications, invoices, and release delivery.",
    tags: ["React Native", "Express", "MongoDB", "Next.js"],
  },
  {
    company: "Geek Tech Solutions",
    role: "Project Lead / Full-Stack Engineer",
    period: "2025 — 2026",
    description:
      "Lenden POS: offline synchronization, restaurant workflows, and native Android printer and barcode integrations. Code reviews, mentoring, and technical interviews.",
    tags: ["Offline-first", "Kotlin", "Real-time systems"],
  },
  {
    company: "Geek Tech Solutions",
    role: "Apprentice Full-Stack Engineer",
    period: "2025",
    description:
      "Frontend and full-stack work for restaurant software, progressing into synchronization, hardware integrations, and operational workflows.",
    tags: ["Frontend", "Restaurant software"],
  },
  {
    company: "Yojana Solutions",
    role: "React Native Developer Intern",
    period: "2024 — 2025",
    description:
      "Sajilo Nirman mobile app. Messaging, paginated history, reply navigation, reactions, attachments, and typed API integration.",
    tags: ["React Native", "TypeScript", "oRPC"],
  },
  {
    company: "Access Academy",
    role: "Computer Science Tutor & Coordinator",
    period: "2022 — Present",
    description:
      "Teaching computer science and programming, coordinating educational activities, and contributing to website and digital operations.",
    tags: ["Teaching", "Coordination"],
  },
];

export interface SkillTool {
  name: string;
  badge?: { src: string; width: number; height: number };
  icon?: "api" | "database" | "ai" | "rag";
}
const toolGroups: { title: string; tools: SkillTool[] }[] = [
  {
    title: "Web & mobile",
    tools: [
      {
        name: "React",
        badge: {
          src: "/stack/react.svg",
          width: 59,
          height: 20,
        },
      },
      {
        name: "React Native",
        badge: {
          src: "/stack/react-native.svg",
          width: 97,
          height: 20,
        },
      },
      {
        name: "Expo",
        badge: {
          src: "/stack/expo.svg",
          width: 55,
          height: 20,
        },
      },
      {
        name: "Next.js",
        badge: {
          src: "/stack/next-js.svg",
          width: 67,
          height: 20,
        },
      },
      {
        name: "TypeScript",
        badge: {
          src: "/stack/typescript.svg",
          width: 87,
          height: 20,
        },
      },
      {
        name: "JavaScript",
        badge: {
          src: "/stack/javascript.svg",
          width: 85,
          height: 20,
        },
      },
      {
        name: "Tailwind CSS",
        badge: {
          src: "/stack/tailwind-css.svg",
          width: 99,
          height: 20,
        },
      },
      {
        name: "Kotlin",
        badge: {
          src: "/stack/kotlin.svg",
          width: 59,
          height: 20,
        },
      },
    ],
  },
  {
    title: "Backend & APIs",
    tools: [
      {
        name: "Node.js",
        badge: {
          src: "/stack/node-js.svg",
          width: 69,
          height: 20,
        },
      },
      {
        name: "Express.js",
        badge: {
          src: "/stack/express-js.svg",
          width: 85,
          height: 20,
        },
      },
      {
        name: "NestJS",
        badge: {
          src: "/stack/nestjs.svg",
          width: 65,
          height: 20,
        },
      },
      {
        name: "FastAPI",
        badge: {
          src: "/stack/fastapi.svg",
          width: 69,
          height: 20,
        },
      },
      {
        name: "Socket.IO",
        badge: {
          src: "/stack/socket-io.svg",
          width: 83,
          height: 20,
        },
      },
      {
        name: "Prisma",
        badge: {
          src: "/stack/prisma.svg",
          width: 65,
          height: 20,
        },
      },
      {
        name: "GraphQL",
        badge: {
          src: "/stack/graphql.svg",
          width: 77,
          height: 20,
        },
      },
      {
        name: "REST APIs",
        icon: "api",
      },
    ],
  },
  {
    title: "Databases & retrieval",
    tools: [
      {
        name: "PostgreSQL",
        badge: {
          src: "/stack/postgresql.svg",
          width: 91,
          height: 20,
        },
      },
      {
        name: "MongoDB",
        badge: {
          src: "/stack/mongodb.svg",
          width: 81,
          height: 20,
        },
      },
      {
        name: "Redis",
        badge: {
          src: "/stack/redis.svg",
          width: 57,
          height: 20,
        },
      },
      {
        name: "MySQL",
        badge: {
          src: "/stack/mysql.svg",
          width: 67,
          height: 20,
        },
      },
      {
        name: "SQLite",
        badge: {
          src: "/stack/sqlite.svg",
          width: 65,
          height: 20,
        },
      },
      {
        name: "ChromaDB",
        icon: "database",
      },
    ],
  },
  {
    title: "Cloud & delivery",
    tools: [
      {
        name: "AWS",
        badge: {
          src: "/stack/aws.svg",
          width: 114,
          height: 28,
        },
      },
      {
        name: "EC2",
        badge: {
          src: "/stack/ec2.svg",
          width: 110,
          height: 28,
        },
      },
      {
        name: "S3",
        badge: {
          src: "/stack/s3.svg",
          width: 101,
          height: 28,
        },
      },
      {
        name: "IAM",
        badge: {
          src: "/stack/iam.svg",
          width: 85,
          height: 28,
        },
      },
      {
        name: "Cloudflare",
        badge: {
          src: "/stack/cloudflare.svg",
          width: 130,
          height: 28,
        },
      },
      {
        name: "Docker",
        badge: {
          src: "/stack/docker.svg",
          width: 98,
          height: 28,
        },
      },
      {
        name: "Nginx",
        badge: {
          src: "/stack/nginx.svg",
          width: 88,
          height: 28,
        },
      },
      {
        name: "Linux",
        badge: {
          src: "/stack/linux.svg",
          width: 86,
          height: 28,
        },
      },
      {
        name: "Ubuntu",
        badge: {
          src: "/stack/ubuntu.svg",
          width: 98,
          height: 28,
        },
      },
      {
        name: "GitHub Actions",
        badge: {
          src: "/stack/github-actions.svg",
          width: 160,
          height: 28,
        },
      },
      {
        name: "GitLab CI/CD",
        badge: {
          src: "/stack/gitlab-ci-cd.svg",
          width: 139,
          height: 28,
        },
      },
    ],
  },
  {
    title: "AI & data",
    tools: [
      {
        name: "Python",
        badge: {
          src: "/stack/python.svg",
          width: 67,
          height: 20,
        },
      },
      {
        name: "Pandas",
        badge: {
          src: "/stack/pandas.svg",
          width: 67,
          height: 20,
        },
      },
      {
        name: "scikit-learn",
        badge: {
          src: "/stack/scikit-learn.svg",
          width: 89,
          height: 20,
        },
      },
      {
        name: "AI",
        icon: "ai",
      },
      {
        name: "RAG",
        icon: "rag",
      },
    ],
  },
  {
    title: "Tools & observability",
    tools: [
      {
        name: "Git",
        badge: {
          src: "/stack/git.svg",
          width: 43,
          height: 20,
        },
      },
      {
        name: "Postman",
        badge: {
          src: "/stack/postman.svg",
          width: 75,
          height: 20,
        },
      },
      {
        name: "Swagger",
        badge: {
          src: "/stack/swagger.svg",
          width: 77,
          height: 20,
        },
      },
      {
        name: "Grafana",
        badge: {
          src: "/stack/grafana.svg",
          width: 107,
          height: 28,
        },
      },
      {
        name: "Loki",
        badge: {
          src: "/stack/loki.svg",
          width: 144,
          height: 28,
        },
      },
      {
        name: "Godot",
        badge: {
          src: "/stack/godot.svg",
          width: 61,
          height: 20,
        },
      },
    ],
  },
];
export const skillGroups = toolGroups.map((group) => ({
  ...group,
  items: group.tools.map((tool) => tool.name).join(", "),
}));
