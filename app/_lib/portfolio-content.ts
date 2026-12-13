// All portfolio copy lives here. The values below are sample content —
// replace them with your own details.

export const owner = {
  name: "Vinh Tran",
  initials: "VT",
  role: "Full-stack Developer",
  location: "Ho Chi Minh City, Vietnam",
  email: "hello@example.com",
  availability: "Open to freelance and full-time roles",
  tagline:
    "I design and build fast, accessible web products — from the database to the last pixel.",
  portrait: "/northstar-portrait.png",
};

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/profile", label: "Profile" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export type SocialLink = { label: string; href: string };

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Email", href: `mailto:${owner.email}` },
];

export type Stat = { value: string; label: string };

export const homeStats: Stat[] = [
  { value: "5+", label: "years building for the web" },
  { value: "30+", label: "projects shipped to production" },
  { value: "12", label: "happy long-term clients" },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  featured?: boolean;
  accent: string;
  /** Showcase artwork (4:5). Swap in a real screenshot at the same path. */
  image: string;
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "learning-platform",
    title: "Cohort Learning Platform",
    category: "Web app",
    year: "2026",
    summary:
      "A course marketplace with live cohorts, learner dashboards, and mentor review flows. Built for speed and accessibility from day one.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    featured: true,
    accent: "#4285f4",
    image: "/showcase/learning-platform.svg",
  },
  {
    slug: "inventory-dashboard",
    title: "Inventory Insights Dashboard",
    category: "Internal tool",
    year: "2025",
    summary:
      "Real-time stock tracking across four warehouses, replacing a tangle of spreadsheets with one reliable view.",
    stack: ["React", "Node.js", "Redis", "Chart.js"],
    featured: true,
    accent: "#2fb3a8",
    image: "/showcase/inventory-dashboard.svg",
  },
  {
    slug: "booking-app",
    title: "Studio Booking App",
    category: "Mobile web",
    year: "2025",
    summary:
      "A mobile-first booking flow for a chain of creative studios, cutting no-shows with reminders and simple rescheduling.",
    stack: ["Next.js", "Tailwind CSS", "Stripe"],
    featured: true,
    accent: "#9b72cb",
    image: "/showcase/booking-app.svg",
  },
  {
    slug: "api-gateway",
    title: "Payments API Gateway",
    category: "Backend",
    year: "2024",
    summary:
      "A typed REST gateway that unified three payment providers behind one interface with full audit logging.",
    stack: ["Go", "PostgreSQL", "OpenAPI"],
    accent: "#f2a93b",
    image: "/showcase/api-gateway.svg",
  },
  {
    slug: "brand-site",
    title: "Coffee Roaster Brand Site",
    category: "Marketing site",
    year: "2024",
    summary:
      "An editorial storefront with a headless CMS so the team can publish new origins without touching code.",
    stack: ["Next.js", "Headless CMS", "Vercel"],
    accent: "#d96570",
    image: "/showcase/brand-site.svg",
  },
  {
    slug: "design-system",
    title: "Component Design System",
    category: "Open source",
    year: "2023",
    summary:
      "A themeable React component library with tokens, docs, and visual regression tests used across five products.",
    stack: ["React", "Storybook", "CSS variables"],
    accent: "#5fa8ff",
    image: "/showcase/design-system.svg",
  },
];

// ---- Home showcase (the images under the navbar) ----

export type ShowcaseSlide = {
  key: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, to keep the subject in frame in a 4:5 crop */
  focus?: string;
  eyebrow: string;
  title: string;
  copy: string;
  cta: { label: string; href: string };
};

export const homeShowcase: ShowcaseSlide[] = [
  {
    key: "profile",
    image: owner.portrait,
    imageAlt: `Portrait of ${owner.name}`,
    focus: "50% 15%",
    eyebrow: "About me",
    title: owner.name,
    copy: `${owner.role} based in ${owner.location}.`,
    cta: { label: "View profile", href: "/profile" },
  },
  {
    key: "projects",
    image: "/showcase/projects.webp",
    imageAlt: "A collage of screens from my projects",
    eyebrow: "My work",
    title: "Projects",
    copy: "Web apps, dashboards, APIs and design systems I've built and shipped.",
    cta: { label: "View projects", href: "/projects" },
  },
];

// ---- About Us ----

export const aboutIntro = {
  eyebrow: "About us",
  title: "A small studio that cares about the details.",
  copy: "We are a compact team of developers and designers who partner with founders and growing companies to turn ideas into dependable software. No hand-offs into a void — the people you talk to are the people who build.",
};

export type Value = { title: string; description: string };

export const values: Value[] = [
  {
    title: "Clarity first",
    description:
      "We write down the problem before we write code, so everyone agrees on what “done” means.",
  },
  {
    title: "Ship in small steps",
    description:
      "Weekly demos and short feedback loops keep projects honest and surprises small.",
  },
  {
    title: "Built to last",
    description:
      "Accessible, tested, documented. We leave codebases better than we found them.",
  },
];

export type Service = { title: string; description: string };

export const services: Service[] = [
  {
    title: "Web applications",
    description:
      "Dashboards, portals, and SaaS products with clean architecture and fast UIs.",
  },
  {
    title: "Marketing websites",
    description:
      "Content-driven sites that load instantly and are easy for your team to update.",
  },
  {
    title: "APIs & backends",
    description:
      "Reliable services, integrations, and data models designed to scale with you.",
  },
  {
    title: "Product consulting",
    description:
      "Technical audits, roadmaps, and hands-on help unblocking a stuck project.",
  },
];

export type TeamMember = { name: string; role: string; initials: string };

export const team: TeamMember[] = [
  { name: "Vinh Tran", role: "Founder · Full-stack Developer", initials: "VT" },
  { name: "Linh Nguyen", role: "Product Designer", initials: "LN" },
  { name: "Minh Le", role: "Backend Engineer", initials: "ML" },
];

// ---- Profile ----

export const profileBio = [
  "I'm a full-stack developer who enjoys the whole journey of a product — sketching the data model, shaping the API, and polishing the interface until it feels effortless.",
  "Lately I've been focused on React Server Components, type-safe backends, and containerised deployments that make shipping boring in the best way.",
];

export type SkillGroup = { group: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Accessibility"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Go", "PostgreSQL", "Redis", "REST & GraphQL"],
  },
  {
    group: "Tooling",
    items: ["Docker", "Nginx", "CI/CD", "Testing", "Figma"],
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
};

export const experience: TimelineItem[] = [
  {
    period: "2024 — Now",
    title: "Founder & Lead Developer",
    place: "Independent studio",
    description:
      "Lead delivery for client web apps end to end, from discovery workshops to production deployments.",
  },
  {
    period: "2022 — 2024",
    title: "Full-stack Developer",
    place: "Product company",
    description:
      "Built customer-facing features and internal tooling; introduced a shared design system across teams.",
  },
  {
    period: "2020 — 2022",
    title: "Frontend Developer",
    place: "Digital agency",
    description:
      "Shipped marketing sites and e-commerce storefronts for brands in retail and hospitality.",
  },
];

export const education: TimelineItem[] = [
  {
    period: "2016 — 2020",
    title: "B.Sc. Computer Science",
    place: "University",
    description:
      "Focused on software engineering, databases, and human-computer interaction.",
  },
];
