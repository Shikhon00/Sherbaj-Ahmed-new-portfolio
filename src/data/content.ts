export const profile = {
  name: "Sherbaj Ahmed",
  role: "Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "Building with LangChain & MCP",
    "Clean Architecture Advocate",
    "React.js / Next.js Engineer",
  ],
  location: "Uttara, Dhaka, Bangladesh",
  email: "sherbazahmed787@gmail.com",
  phone: "+8801991737459",
  github: "https://github.com/Shikhon00",
  linkedin: "https://www.linkedin.com/in/sherbaj-ahmed-16ab6a19a/",
  facebook: "https://www.facebook.com/sa.shikhon",
  summary:
    "Full-stack developer with hands-on experience building RESTful APIs and full-stack applications using Node.js and Express.js, grounded in TypeScript and Clean Architecture principles. Equally comfortable across the stack with React.js and Next.js, and currently expanding into applied AI development with n8n, LangChain, LangGraph, and MCP servers. Focused on building scalable, secure, and maintainable systems on both the backend and frontend.",
  tagline:
    "I build robust, scalable web applications — from RESTful APIs and clean backend architecture to polished React and Next.js interfaces.",
};

export const stats = [
  { label: "CGPA", value: "3.70/4.00" },
  { label: "Research paper", value: "1 submitted" },
  { label: "Shipped projects", value: "3" },
  { label: "Languages spoken", value: "2" },
];

export const experience = [
  {
    role: "Backend Developer Intern",
    org: "3mtechbd.com",
    start: "2026-02-12",
    end: "2026-06-24",
    dateLabel: "Feb 12, 2026 — Jun 24, 2026",
    bullets: [
      "Developed and maintained RESTful API endpoints using Node.js and Express.js, supporting core application features for a production system.",
      "Collaborated with the engineering team to design, test, and document API routes, ensuring consistent request/response structures and error handling.",
      "Used Git and Postman for version control and API testing throughout the development workflow.",
      "Completed the internship with a certification of completion in recognition of contributions to the engineering team.",
    ],
  },
];

export type SkillItem = {
  name: string;
  icon: string;
};

export type SkillCategory = {
  key: string;
  label: string;
  icon: string;
  items: SkillItem[];
};

export const techCategories: SkillCategory[] = [
  {
    key: "languages",
    label: "Languages",
    icon: "fa-solid fa-code",
    items: [
      { name: "TypeScript", icon: "fa-solid fa-code" },
      { name: "JavaScript (ES6)", icon: "fa-brands fa-js" },
      { name: "Python (fundamental)", icon: "fa-brands fa-python" },
      { name: "C# (fundamental)", icon: "fa-solid fa-hashtag" },
    ],
  },
  {
    key: "architecture",
    label: "Architecture & Practices",
    icon: "fa-solid fa-sitemap",
    items: [
      { name: "Clean Architecture", icon: "fa-solid fa-layer-group" },
      { name: "MVC", icon: "fa-solid fa-diagram-project" },
      { name: "RESTful API Design", icon: "fa-solid fa-network-wired" },
      { name: "MCP Server Fundamentals", icon: "fa-solid fa-plug-circle-bolt" },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    icon: "fa-solid fa-server",
    items: [
      { name: "Node.js", icon: "fa-brands fa-node-js" },
      { name: "Express.js", icon: "fa-solid fa-server" },
      { name: "ASP.NET Core (learning)", icon: "fa-brands fa-microsoft" },
    ],
  },
  {
    key: "frontend",
    label: "Frontend",
    icon: "fa-brands fa-react",
    items: [
      { name: "React.js", icon: "fa-brands fa-react" },
      { name: "Next.js", icon: "fa-solid fa-bolt" },
    ],
  },
  {
    key: "ai",
    label: "AI / LLM Tooling",
    icon: "fa-solid fa-robot",
    items: [
      { name: "n8n", icon: "fa-solid fa-diagram-project" },
      { name: "LangChain", icon: "fa-solid fa-link" },
      { name: "LangGraph (fundamentals)", icon: "fa-solid fa-share-nodes" },
    ],
  },
  {
    key: "databases",
    label: "Databases",
    icon: "fa-solid fa-database",
    items: [
      { name: "MongoDB", icon: "fa-solid fa-leaf" },
      { name: "MySQL", icon: "fa-solid fa-database" },
      { name: "PostgreSQL", icon: "fa-solid fa-database" },
    ],
  },
  {
    key: "tools",
    label: "Tools & Platforms",
    icon: "fa-solid fa-toolbox",
    items: [
      { name: "Git", icon: "fa-brands fa-git-alt" },
      { name: "GitHub", icon: "fa-brands fa-github" },
      { name: "Docker", icon: "fa-brands fa-docker" },
      { name: "Postman", icon: "fa-solid fa-paper-plane" },
      { name: "Visual Studio", icon: "fa-brands fa-microsoft" },
      { name: "VS Code", icon: "fa-solid fa-code" },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  stack: string[];
  github: string;
  live?: string;
  summary: string;
  features: string[];
  detail: string[];
};

export const projects: Project[] = [
  {
    slug: "fitfuel",
    name: "FitFuel",
    tagline: "Food Ordering System",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Vercel"],
    github: "https://github.com/Shikhon00/FoodOrderingSystem.git",
    live: "https://food-ordering-system-virid-nine.vercel.app/",
    summary:
      "A full-stack food ordering web application with authentication, payments, and order management built from scratch.",
    features: [
      "Developed a full-stack food ordering web application using React, Node.js, Express, and MongoDB.",
      "Implemented JWT authentication and role-based access control across customer and admin flows.",
      "Integrated the Stripe payment gateway alongside cart and order management.",
      "Built RESTful APIs with Mongoose, with secure data handling throughout.",
      "Designed a responsive dashboard UI for order tracking and management.",
    ],
    detail: [
      "FitFuel is a full-stack food ordering platform built to explore a complete commerce flow end to end — from browsing a menu to placing an order to tracking it through fulfillment.",
      "On the backend, the API is built with Express and MongoDB/Mongoose, with JWT-based authentication and role-based access control separating customer and admin capabilities. Payments run through Stripe, with server-side handling for cart totals, order state, and webhooks.",
      "The frontend is a React single-page app with a responsive dashboard for managing orders, built with an emphasis on clear state handling for cart and order lifecycle.",
      "Deployed on Vercel.",
    ],
  },
  {
    slug: "shipnow",
    name: "ShipNow",
    tagline: "Next.js Logistics & Analytics Dashboard",
    stack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Recharts", "TanStack Table"],
    github: "https://github.com/Shikhon00/SHIP_NOW_PROJECT.git",
    live: "https://ship-now-project-livid.vercel.app/",
    summary:
      "A responsive logistics dashboard with a reusable design system, real-time analytics, and paginated data tables.",
    features: [
      "Engineered a responsive logistics dashboard using Next.js App Router, TypeScript, and Tailwind CSS.",
      "Architected a unified design system with reusable UI primitives across the dashboard.",
      "Integrated real-time analytics with interactive Recharts visualizations.",
      "Built dynamic, paginated data management tables powered by TanStack Table.",
    ],
    detail: [
      "ShipNow is a logistics and analytics dashboard focused on giving operations teams a clear read on shipments, volumes, and performance at a glance.",
      "Built on the Next.js App Router with TypeScript throughout, the UI is powered by a small internal design system of reusable primitives — cards, tables, filters, and chart containers — kept consistent with Tailwind CSS.",
      "Analytics views use Recharts for real-time-feeling visualizations, while the data-heavy views run on TanStack Table for sorting, filtering, and pagination over larger shipment datasets.",
    ],
  },
  {
    slug: "recipe-finder",
    name: "Recipe Finder",
    tagline: "🍱 Recipe Discovery App",
    stack: ["React.js", "JavaScript", "REST API", "CSS3"],
    github: "https://github.com/Shikhon00/Recipe-Finder-API-project.git",
    live: "https://shikhon00.github.io/Recipe-Finder-API-project/",
    summary:
      "A recipe finder web application with search functionality and trending food categories for discovering meals easily.",
    features: ["Recipe Search", "Categories", "Food Cards", "Clean Navigation"],
    detail: [
      "Recipe Finder helps people discover meals quickly — search for a dish or browse trending food categories, with results laid out as clean, scannable food cards.",
      "The focus was on a fast, uncluttered browsing experience: simple navigation, clear categories, and cards that surface the essentials at a glance.",
    ],
  },
];

export const research = {
  title: "NeuroSE-Net: Cross-Dataset Brain Tumor MRI Classification",
  venue: "Submitted to IEEE BECITHCON 2026",
  date: "June 2026",
  bullets: [
    "Co-authored research evaluating a ResNet152-based classifier enhanced with SE channel attention for multi-class brain tumor MRI classification.",
    "Designed a feasibility workflow for clinical MRI slices utilizing majority voting, modality consistency checking, and Grad-CAM explainability.",
  ],
};

export type Certification = {
  name: string;
  org: string;
  year: string;
  link?: string;
};

export const certifications: Certification[] = [
  {
    name: "Backend Development Internship Certificate",
    org: "3M Tech BD",
    year: "2026",
  },
  {
    name: "MERN Stack Development",
    org: "Eshikhon.com",
    year: "Completed 2026",
    link: "https://eshikhon.site/certificate/ESH-147425409527014437",
  },
];

export const education = [
  {
    degree: "Bachelor of Science (BCSE)",
    school: "IUBAT — International University of Business Agriculture and Technology, Dhaka",
    period: "Completed 2026",
    detail: "CGPA: 3.70/4.00",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Sherpur Biggan College, Sherpur",
    period: "Completed 2020",
    detail: "GPA: 5.00/5.00",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Imam Bari High School, Sherpur",
    period: "Completed 2018",
    detail: "GPA: 4.83/5.00",
  },
];

export const navTabs = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

export const navLinks = navTabs;

export type JourneyItem = {
  tag: string;
  dateLabel: string;
  title: string;
  description: string;
};

export const journey: JourneyItem[] = [
  {
    tag: "2018 — 2020",
    dateLabel: "foundations",
    title: "Built the fundamentals",
    description:
      "Secondary School Certificate at Imam Bari High School, then Higher Secondary Certificate at Sherpur Biggan College with a 5.00/5.00 GPA — where the interest in systems and problem-solving started.",
  },
  {
    tag: "2026",
    dateLabel: "education",
    title: "Graduated — BSc in CSE",
    description:
      "Completed a Bachelor of Science in Computer Science & Engineering at IUBAT, Dhaka, with a 3.70/4.00 CGPA — building a foundation in algorithms, systems, and software design.",
  },
  {
    tag: "2026",
    dateLabel: "certification",
    title: "MERN Stack Development",
    description:
      "Completed the MERN Stack Development program at Eshikhon.com, going deep on MongoDB, Express, React, and Node.js through hands-on builds.",
  },
  {
    tag: "Feb — Jun 2026",
    dateLabel: "experience",
    title: "Backend Developer Intern @ 3M Tech BD",
    description:
      "Built and maintained RESTful API endpoints in Node.js and Express for a production system, and worked directly with an engineering team on API design, testing, and documentation.",
  },
  {
    tag: "project",
    dateLabel: "shipped",
    title: "Built FitFuel",
    description:
      "A full-stack food ordering system — React, Node.js, Express, and MongoDB — with JWT auth, role-based access, and Stripe payments.",
  },
  {
    tag: "project",
    dateLabel: "shipped",
    title: "Built ShipNow",
    description:
      "A logistics and analytics dashboard on the Next.js App Router with TypeScript, a reusable design system, and real-time-feeling Recharts visualizations.",
  },
  {
    tag: "now",
    dateLabel: "in progress",
    title: "Applied AI & research",
    description:
      "Co-authoring NeuroSE-Net, a brain tumor MRI classification study submitted to IEEE BECITHCON 2026, while going deeper into LangChain, LangGraph, MCP servers, and n8n.",
  },
];

