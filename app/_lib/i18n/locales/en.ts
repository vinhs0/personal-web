import type { Dictionary } from "@/app/_lib/i18n/dictionary";

export const en: Dictionary = {
  meta: {
    siteTitle: "{name} — {role}",
    siteDescription:
      "Portfolio of {name}, a full-stack developer building fast, accessible web products.",
    aboutDescription: "Who we are, what we value, and how we work.",
    contactDescription: "Get in touch with {name}.",
    profileDescription: "{name} — {role}. Skills, experience, and education.",
    projectsDescription: "Selected web apps, websites, and backend systems.",
  },
  nav: {
    home: "Home",
    about: "About Us",
    profile: "Profile",
    projects: "Projects",
    contact: "Contact",
    hireMe: "Hire me",
    mainLabel: "Main",
    footerLabel: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle light and dark theme",
    toggleThemeTitle: "Toggle theme",
    language: "Language",
  },
  owner: {
    role: "Full-stack Developer",
    location: "Ho Chi Minh City, Vietnam",
    availability: "Open to freelance and full-time roles",
    tagline:
      "I design and build fast, accessible web products — from the database to the last pixel.",
  },
  social: { email: "Email" },
  home: {
    greeting: "Hi, I'm {name}.",
    headline: "I build for the web.",
    seeWork: "See my work",
    viewProfile: "View profile",
    highlightsLabel: "Highlights",
    stats: [
      "years building for the web",
      "projects shipped to production",
      "happy long-term clients",
    ],
    featuredEyebrow: "Selected work",
    featuredTitle: "A few projects I'm proud of.",
    allProjects: "All projects",
  },
  showcase: {
    label: "Get to know me",
    previous: "Previous",
    next: "Next",
    chooseSlide: "Choose a slide",
    show: "Show {name}",
    pause: "Pause auto-rotation",
    play: "Play auto-rotation",
    status: "Showing {n} of {count}: {name}",
    slideLabel: "{n} of {count}: {name}",
    profile: {
      eyebrow: "About me",
      copy: "{role} based in {location}.",
      cta: "View profile",
      imageAlt: "Portrait of {name}",
    },
    projects: {
      eyebrow: "My work",
      title: "Projects",
      copy: "Web apps, dashboards, APIs and design systems I've built and shipped.",
      cta: "View projects",
      imageAlt: "A collage of screens from my projects",
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Things I've designed, built, and shipped.",
    copy: "A mix of client work, internal tools, and open-source projects — each one solving a real problem for real people.",
    listLabel: "Project list",
    viewProject: "View project",
    items: {
      "learning-platform": {
        title: "Cohort Learning Platform",
        category: "Web app",
        summary:
          "A course marketplace with live cohorts, learner dashboards, and mentor review flows. Built for speed and accessibility from day one.",
      },
      "inventory-dashboard": {
        title: "Inventory Insights Dashboard",
        category: "Internal tool",
        summary:
          "Real-time stock tracking across four warehouses, replacing a tangle of spreadsheets with one reliable view.",
      },
      "booking-app": {
        title: "Studio Booking App",
        category: "Mobile web",
        summary:
          "A mobile-first booking flow for a chain of creative studios, cutting no-shows with reminders and simple rescheduling.",
      },
      "api-gateway": {
        title: "Payments API Gateway",
        category: "Backend",
        summary:
          "A typed REST gateway that unified three payment providers behind one interface with full audit logging.",
      },
      "brand-site": {
        title: "Coffee Roaster Brand Site",
        category: "Marketing site",
        summary:
          "An editorial storefront with a headless CMS so the team can publish new origins without touching code.",
      },
      "design-system": {
        title: "Component Design System",
        category: "Open source",
        summary:
          "A themeable React component library with tokens, docs, and visual regression tests used across five products.",
      },
    },
  },
  about: {
    eyebrow: "About us",
    title: "A small studio that cares about the details.",
    copy: "We are a compact team of developers and designers who partner with founders and growing companies to turn ideas into dependable software. No hand-offs into a void — the people you talk to are the people who build.",
    valuesEyebrow: "What we value",
    valuesTitle: "How we like to work.",
    flipHint: "Tap a card to flip it.",
    flip: "flip",
    values: [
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
    ],
    servicesEyebrow: "Services",
    servicesTitle: "What we can help with.",
    services: [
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
    ],
    teamEyebrow: "The team",
    teamTitle: "The people behind the work.",
    teamRoles: ["Founder · Full-stack Developer", "Product Designer", "Backend Engineer"],
    seeProjects: "See our projects",
    workWithUs: "Work with us",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something together.",
    copy: "Tell me a little about your project, timeline, and budget. I usually reply within two working days.",
    availabilityNote:
      "{availability}. Based in {location} and happy to work remotely across time zones.",
    elsewhere: "Elsewhere",
  },
  profile: {
    eyebrow: "Profile",
    bio: [
      "I'm a full-stack developer who enjoys the whole journey of a product — sketching the data model, shaping the API, and polishing the interface until it feels effortless.",
      "Lately I've been focused on React Server Components, type-safe backends, and containerised deployments that make shipping boring in the best way.",
    ],
    locationLabel: "location",
    emailLabel: "email",
    skillsEyebrow: "Skills",
    skillsTitle: "Tools I reach for.",
    skillGroups: ["Frontend", "Backend", "Tooling"],
    skillTerms: { accessibility: "Accessibility", testing: "Testing" },
    globeHint: "drag the globe ↻",
    experienceEyebrow: "Experience",
    experienceTitle: "Where I've worked.",
    experience: [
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
    ],
    educationEyebrow: "Education",
    educationTitle: "Where I learned.",
    education: [
      {
        period: "2016 — 2020",
        title: "B.Sc. Computer Science",
        place: "University",
        description:
          "Focused on software engineering, databases, and human-computer interaction.",
      },
    ],
    cta: "Let's work together",
  },
};
