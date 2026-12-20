import quickbiteImg from "../assets/quickbite.jpg";
import medikitImg from "../assets/medikit.jpg";
import employeehubImg from "../assets/employeehub.jpg";
import bandamartImg from "../assets/bandamart.jpg";

export const SOCIALS = {
  github: "https://github.com/alokmishra9",
  linkedin: "https://linkedin.com/in/alok-mishra09",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

/* ---------------------------------- ABOUT --------------------------------- */

export interface TimelineItem {
  phase: string;
  title: string;
  body: string;
  tags: string[];
}

export const TIMELINE: TimelineItem[] = [
  {
    phase: "01",
    title: "BCA — Axis Institute of Higher Education",
    body: "Built my foundation in computer applications at Axis Institute of Higher Education, affiliated with CSJMU — where curiosity about how software really works turned into a craft.",
    tags: ["Computer Applications", "CSJMU", "Fundamentals"],
  },
  {
    phase: "02",
    title: "Frontend Development",
    body: "Fell in love with the visual side of the web — HTML, CSS, JavaScript, React and Tailwind CSS. Learned to think in components, motion and user emotion, not just pixels.",
    tags: ["React", "JavaScript", "Tailwind CSS", "UI/UX"],
  },
  {
    phase: "03",
    title: "Java & Backend Development",
    body: "Went deeper into the engine room — Java, Spring Boot, C# and ASP.NET Core. Architecture, APIs and the discipline of building systems that scale beyond a single screen.",
    tags: ["Java", "Spring Boot", "ASP.NET Core", "REST APIs"],
  },
  {
    phase: "04",
    title: "Database Management",
    body: "Data is the memory of every product. I design and manage relational schemas with MySQL and SQL Server, keeping information structured, queryable and safe.",
    tags: ["MySQL", "SQL Server", "Schema Design"],
  },
  {
    phase: "05",
    title: "AI Exploration",
    body: "Now exploring the intelligence layer — AI integration, prompt engineering and AI-assisted development workflows that make products feel less like tools and more like collaborators.",
    tags: ["AI Integration", "Prompt Engineering", "Google AI Studio"],
  },
  {
    phase: "06",
    title: "Real-World Project Development",
    body: "Everything converges in shipped work — cafeteria ordering systems, medicine delivery concepts, HR platforms and multi-role e-commerce. Real users, real constraints, real lessons.",
    tags: ["Product Thinking", "Full-Stack", "Shipping"],
  },
];

/* -------------------------------- TECH STACK ------------------------------- */

export interface Skill {
  name: string;
  desc: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: string;
  skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    accent: "#00D4FF",
    skills: [
      { name: "HTML5", desc: "Semantic, accessible markup that gives every interface a solid skeleton." },
      { name: "CSS3", desc: "Modern layouts, custom properties and animation systems that make designs breathe." },
      { name: "JavaScript", desc: "The language of interactivity — logic, DOM choreography and dynamic experiences." },
      { name: "React", desc: "Component-driven UIs with hooks, state architecture and reusable design systems." },
      { name: "Tailwind CSS", desc: "Utility-first styling for rapid, consistent and highly custom interfaces." },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    accent: "#8B5CF6",
    skills: [
      { name: "Java", desc: "Robust, object-oriented engineering for reliable server-side systems." },
      { name: "C#", desc: "Strongly-typed development across the .NET ecosystem." },
      { name: "ASP.NET Core", desc: "MVC web applications and APIs with enterprise-grade structure." },
      { name: "Spring Boot", desc: "Production-ready Java backends with clean REST architecture." },
    ],
  },
  {
    id: "database",
    label: "Database",
    accent: "#C7F36B",
    skills: [
      { name: "MySQL", desc: "Relational schema design and optimisation for web applications." },
      { name: "SQL Server", desc: "Enterprise data management within the Microsoft stack." },
    ],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    accent: "#F5F5F7",
    skills: [
      { name: "Git", desc: "Version control discipline — branching, history and collaboration." },
      { name: "GitHub", desc: "Where my code lives, evolves and meets the open-source world." },
      { name: "VS Code", desc: "My primary cockpit — tuned extensions, snippets and workflows." },
      { name: "Figma", desc: "Designing and prototyping interfaces before a single line of code." },
    ],
  },
  {
    id: "ai",
    label: "AI & Emerging Tech",
    accent: "#00D4FF",
    skills: [
      { name: "AI Integration", desc: "Embedding intelligent features and assistants into real products." },
      { name: "Prompt Engineering", desc: "Directing language models with precision to get production-grade output." },
      { name: "Google AI Studio", desc: "Prototyping and experimenting with Gemini-powered experiences." },
      { name: "AI-Assisted Development", desc: "Using AI as a force multiplier across the whole build process." },
    ],
  },
];

export const ORBIT_SKILLS = [
  "React", "Java", "JavaScript", "Spring Boot", "Tailwind CSS",
  "MySQL", "ASP.NET Core", "C#", "Git", "AI Integration", "HTML5", "CSS3",
];

/* --------------------------------- PROJECTS -------------------------------- */

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  overview: string;
  image: string;
  imageAlt: string;
  tech: string[];
  features: string[];
  accent: string;
  role: string;
  github: string;
}

export const PROJECTS: Project[] = [
  {
    id: "quickbite",
    index: "01",
    name: "QuickBite",
    tagline: "College Cafeteria Ordering System",
    description:
      "A digital ordering experience that replaces cafeteria queues with a tap — students and faculty browse cafeterias, explore interactive menus and check out in seconds.",
    overview:
      "QuickBite reimagines the college cafeteria run. Instead of standing in line between lectures, students and faculty open the app, pick a cafeteria, build their order from a live interactive menu and check out through a clean, focused flow. Authentication keeps every order personal, and the interface is designed to be usable at a glance — even in a crowded corridor.",
    image: quickbiteImg,
    imageAlt: "QuickBite cafeteria ordering application shown on a laptop and smartphone with a dark menu interface",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Dedicated student & faculty experience",
      "Cafeteria listings with rich presentation",
      "Interactive, explorable digital menu",
      "End-to-end food ordering flow",
      "Streamlined checkout interface",
      "Login & signup authentication",
    ],
    accent: "#C7F36B",
    role: "Design & Frontend Development",
    github: SOCIALS.github,
  },
  {
    id: "medikit",
    index: "02",
    name: "MediKit",
    tagline: "Medicine Delivery & AI Pharmacist Concept",
    description:
      "A medicine delivery experience paired with an AI pharmacist concept — making healthcare discovery feel as simple and reassuring as ordering anything else online.",
    overview:
      "MediKit explores what happens when healthcare meets thoughtful interface design. Users discover medicines through a clean, searchable experience, arrange delivery, and interact with an AI-powered pharmacist concept designed to guide them with clarity. The concept focuses on trust — calm visuals, readable information and a flow that never overwhelms someone who may already be unwell.",
    image: medikitImg,
    imageAlt: "MediKit medicine delivery app on smartphone and tablet with an AI pharmacist chat interface",
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "AI Integration"],
    features: [
      "Guided medicine discovery & search",
      "Medicine delivery experience design",
      "AI-powered pharmacist concept",
      "Calm, user-friendly health interface",
      "Trust-first information hierarchy",
    ],
    accent: "#00D4FF",
    role: "Concept, UI Design & Development",
    github: SOCIALS.github,
  },
  {
    id: "employeehub",
    index: "03",
    name: "EmployeeHub",
    tagline: "EmployeeHub Management System",
    description:
      "A business-grade HR platform for EmployeeHub — employee management, dashboards and database-driven workflows in one responsive admin system.",
    overview:
      "Built for a real business context, EmployeeHub gives Hindustan Ayurvedic Commodities a single place to manage its people. An HR dashboard surfaces what matters, employee records stay organised through direct MySQL integration, and the responsive admin interface keeps daily operations smooth — a workflow tool designed around how businesses actually run.",
    image: employeehubImg,
    imageAlt: "EmployeeHub HR management dashboard with employee tables and analytics on a desktop monitor",
    tech: ["ASP.NET Core MVC", "C#", "MySQL"],
    features: [
      "HR dashboard with operational overview",
      "Complete employee management",
      "Direct MySQL database integration",
      "Responsive admin interface",
      "Business-oriented workflow design",
    ],
    accent: "#8B5CF6",
    role: "Full-Stack Development",
    github: SOCIALS.github,
  },
  {
    id: "bandamart",
    index: "04",
    name: "Banda Mart",
    tagline: "Multi-Role E-Commerce Management Platform",
    description:
      "A multi-role commerce platform where admins, agency holders, retailers and customers each get a purpose-built workflow — powered by Java and Spring Boot.",
    overview:
      "Banda Mart is a study in role-based product design. One platform serves four very different users: admins overseeing the system, agency holders managing their network, retailers running their storefront operations, and customers simply trying to buy. Each role gets a tailored dashboard and workflow, all backed by a Spring Boot and MySQL foundation built for structured growth.",
    image: bandamartImg,
    imageAlt: "Banda Mart multi-role e-commerce platform dashboards on laptop and smartphone mockups",
    tech: ["Java", "Spring Boot", "MySQL"],
    features: [
      "Admin management console",
      "Agency holder dashboard",
      "Retailer management workflows",
      "Customer shopping workflow",
      "Role-based access & experiences",
    ],
    accent: "#C7F36B",
    role: "Backend Architecture & Development",
    github: SOCIALS.github,
  },
];

/* -------------------------------- EXPERIENCE ------------------------------- */

export interface ExperienceItem {
  kind: string;
  title: string;
  org: string;
  body: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    kind: "Internship",
    title: "Web Development Intern",
    org: "Prodesk IT & Engineering Services",
    body: "Hands-on industry experience building web interfaces in a professional engineering environment — learning how real teams ship, review and refine production work.",
  },
  {
    kind: "Certification",
    title: "Data Analytics Certificate",
    org: "TCS",
    body: "Certified learning in data analytics through TCS — strengthening the data-driven thinking I bring to dashboards, platforms and product decisions.",
  },
  {
    kind: "Shipped Work",
    title: "Real-World Development Projects",
    org: "Independent & Academic Builds",
    body: "From QuickBite's cafeteria ordering to Banda Mart's multi-role commerce platform — complete products designed, engineered and refined end to end.",
  },
  {
    kind: "Always On",
    title: "Continuous Technical Learning",
    org: "Self-Directed",
    body: "A deliberate practice of staying current — new frameworks, AI tooling and design systems, explored through constant experimentation and building.",
  },
];

/* --------------------------------- SERVICES -------------------------------- */

export interface Service {
  index: string;
  title: string;
  body: string;
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    index: "01",
    title: "Website Development",
    body: "Complete, production-ready websites engineered from scratch — fast, secure and built to grow with your goals.",
    deliverables: ["Custom builds", "CMS-ready structure", "Performance-first"],
  },
  {
    index: "02",
    title: "Responsive Frontend Development",
    body: "Pixel-faithful interfaces that feel flawless on every screen, from a phone in a cafeteria queue to a cinema display.",
    deliverables: ["React & Tailwind", "Mobile-first", "Cross-browser"],
  },
  {
    index: "03",
    title: "Interactive UI Development",
    body: "Interfaces that respond, animate and delight — micro-interactions and motion systems that make products feel alive.",
    deliverables: ["Motion design", "3D elements", "Micro-interactions"],
  },
  {
    index: "04",
    title: "Website Redesign",
    body: "Transforming dated websites into modern digital experiences that match the ambition of the brand behind them.",
    deliverables: ["UX audit", "Visual overhaul", "Modern stack"],
  },
  {
    index: "05",
    title: "Landing Page Development",
    body: "High-converting landing pages with cinematic visuals and a story arc engineered to turn visitors into customers.",
    deliverables: ["Conversion-focused", "Awwwards-style", "Fast load"],
  },
  {
    index: "06",
    title: "AI-Powered Web App Concepts",
    body: "Prototypes and concepts that embed AI assistants, smart search and intelligent workflows into web products.",
    deliverables: ["AI chat interfaces", "Smart features", "Rapid prototypes"],
  },
];
