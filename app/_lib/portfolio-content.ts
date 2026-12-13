// Portfolio content. Facts that read the same in every language (names,
// links, images, tech names) live here; every sentence lives in the
// language files under ./i18n/locales. `buildContent` joins the two.
// The values are sample content — replace them with your own details.

import { directionOf, fill, type Locale } from "@/app/_lib/i18n/config";
import type { Dictionary, ProjectSlug } from "@/app/_lib/i18n/dictionary";
import { ar } from "@/app/_lib/i18n/locales/ar";
import { en } from "@/app/_lib/i18n/locales/en";
import { es } from "@/app/_lib/i18n/locales/es";
import { fr } from "@/app/_lib/i18n/locales/fr";
import { ru } from "@/app/_lib/i18n/locales/ru";
import { vi } from "@/app/_lib/i18n/locales/vi";
import { zh } from "@/app/_lib/i18n/locales/zh";

const dictionaries: Record<Locale, Dictionary> = { en, vi, es, fr, zh, ru, ar };

// ---- Language-neutral facts ----

const person = {
  name: "Vinh Tran",
  firstName: "Vinh",
  initials: "VT",
  email: "hello@example.com",
  portrait: "/northstar-portrait.png",
};

const profiles = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

const statValues = ["5+", "30+", "12"] as const;

const projectFacts: Array<{
  slug: ProjectSlug;
  year: string;
  stack: string[];
  accent: string;
  /** Showcase artwork (4:5). Swap in a real screenshot at the same path. */
  image: string;
  featured?: boolean;
  link?: string;
}> = [
  {
    slug: "learning-platform",
    year: "2026",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    featured: true,
    accent: "#4285f4",
    image: "/showcase/learning-platform.svg",
  },
  {
    slug: "inventory-dashboard",
    year: "2025",
    stack: ["React", "Node.js", "Redis", "Chart.js"],
    featured: true,
    accent: "#2fb3a8",
    image: "/showcase/inventory-dashboard.svg",
  },
  {
    slug: "booking-app",
    year: "2025",
    stack: ["Next.js", "Tailwind CSS", "Stripe"],
    featured: true,
    accent: "#9b72cb",
    image: "/showcase/booking-app.svg",
  },
  {
    slug: "api-gateway",
    year: "2024",
    stack: ["Go", "PostgreSQL", "OpenAPI"],
    accent: "#f2a93b",
    image: "/showcase/api-gateway.svg",
  },
  {
    slug: "brand-site",
    year: "2024",
    stack: ["Next.js", "Headless CMS", "Vercel"],
    accent: "#d96570",
    image: "/showcase/brand-site.svg",
  },
  {
    slug: "design-system",
    year: "2023",
    stack: ["React", "Storybook", "CSS variables"],
    accent: "#5fa8ff",
    image: "/showcase/design-system.svg",
  },
];

const teamFacts = [
  { name: "Vinh Tran", initials: "VT" },
  { name: "Linh Nguyen", initials: "LN" },
  { name: "Minh Le", initials: "ML" },
];

/** Skill names; the few that are ordinary words are translated by key. */
const skillFacts: Array<Array<string | { term: keyof Dictionary["profile"]["skillTerms"] }>> = [
  ["React", "Next.js", "TypeScript", "Tailwind CSS", { term: "accessibility" }],
  ["Node.js", "Go", "PostgreSQL", "Redis", "REST & GraphQL"],
  ["Docker", "Nginx", "CI/CD", { term: "testing" }, "Figma"],
];

// ---- Types the pages use ----

export type NavItem = { href: string; label: string };
export type SocialLink = { label: string; href: string };
export type Stat = { value: string; label: string };
export type Project = (typeof projectFacts)[number] & {
  title: string;
  category: string;
  summary: string;
};
export type TeamMember = { name: string; role: string; initials: string };
export type SkillGroup = { group: string; items: string[] };
export type TimelineItem = Dictionary["profile"]["experience"][number];
export type ShowcaseSlide = {
  key: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, to keep the subject in frame when cropped */
  focus?: string;
  eyebrow: string;
  title: string;
  copy: string;
  cta: { label: string; href: string };
};

/** Everything a page needs, in one language. */
export function buildContent(locale: Locale) {
  const dictionary = dictionaries[locale];
  const owner = { ...person, ...dictionary.owner };

  // Page titles and descriptions name the owner through {name} and {role}.
  const meta = Object.fromEntries(
    Object.entries(dictionary.meta).map(([key, text]) => [
      key,
      fill(text, { name: person.name, role: owner.role }),
    ]),
  ) as Dictionary["meta"];
  const t: Dictionary = { ...dictionary, meta };

  const projects: Project[] = projectFacts.map((facts) => ({
    ...facts,
    ...t.projects.items[facts.slug],
  }));

  return {
    locale,
    dir: directionOf(locale),
    t,
    owner,
    navItems: [
      { href: "/", label: t.nav.home },
      { href: "/about", label: t.nav.about },
      { href: "/profile", label: t.nav.profile },
      { href: "/projects", label: t.nav.projects },
      { href: "/contact", label: t.nav.contact },
    ] satisfies NavItem[],
    socialLinks: [
      ...profiles,
      { label: t.social.email, href: `mailto:${person.email}` },
    ] satisfies SocialLink[],
    homeStats: statValues.map((value, i) => ({ value, label: t.home.stats[i] })) satisfies Stat[],
    projects,
    showcase: [
      {
        key: "profile",
        image: person.portrait,
        imageAlt: fill(t.showcase.profile.imageAlt, { name: person.name }),
        focus: "50% 15%",
        eyebrow: t.showcase.profile.eyebrow,
        title: person.name,
        copy: fill(t.showcase.profile.copy, { role: owner.role, location: owner.location }),
        cta: { label: t.showcase.profile.cta, href: "/profile" },
      },
      {
        key: "projects",
        image: "/showcase/projects.webp",
        imageAlt: t.showcase.projects.imageAlt,
        eyebrow: t.showcase.projects.eyebrow,
        title: t.showcase.projects.title,
        copy: t.showcase.projects.copy,
        cta: { label: t.showcase.projects.cta, href: "/projects" },
      },
    ] satisfies ShowcaseSlide[],
    team: teamFacts.map((member, i) => ({ ...member, role: t.about.teamRoles[i] })) satisfies TeamMember[],
    skills: skillFacts.map((items, i) => ({
      group: t.profile.skillGroups[i],
      items: items.map((item) => (typeof item === "string" ? item : t.profile.skillTerms[item.term])),
    })) satisfies SkillGroup[],
  };
}

export type Content = ReturnType<typeof buildContent>;
