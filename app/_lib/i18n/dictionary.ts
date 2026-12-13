// The shape every language file must fill in. Strings may contain {name}
// placeholders, which `fill` from ./config replaces.

type TitledText = { title: string; description: string };

type TimelineText = {
  period: string;
  title: string;
  place: string;
  description: string;
};

export type ProjectSlug =
  | "learning-platform"
  | "inventory-dashboard"
  | "booking-app"
  | "api-gateway"
  | "brand-site"
  | "design-system";

export type Dictionary = {
  /** {name} and {role} are filled in from the owner's details */
  meta: {
    /** Browser tab title of the home page */
    siteTitle: string;
    siteDescription: string;
    aboutDescription: string;
    contactDescription: string;
    profileDescription: string;
    projectsDescription: string;
  };
  nav: {
    home: string;
    about: string;
    profile: string;
    projects: string;
    contact: string;
    hireMe: string;
    mainLabel: string;
    footerLabel: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    toggleThemeTitle: string;
    /** Label of the language menu button, for screen readers */
    language: string;
  };
  owner: {
    role: string;
    location: string;
    availability: string;
    tagline: string;
  };
  social: { email: string };
  home: {
    /** {name} is the owner's first name */
    greeting: string;
    headline: string;
    seeWork: string;
    viewProfile: string;
    highlightsLabel: string;
    stats: [string, string, string];
    featuredEyebrow: string;
    featuredTitle: string;
    allProjects: string;
  };
  showcase: {
    label: string;
    previous: string;
    next: string;
    chooseSlide: string;
    /** {name} is the slide's eyebrow */
    show: string;
    pause: string;
    play: string;
    /** {n}, {count}, {name} */
    status: string;
    /** {n}, {count}, {name} */
    slideLabel: string;
    profile: {
      eyebrow: string;
      /** {role}, {location} */
      copy: string;
      cta: string;
      /** {name} */
      imageAlt: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      copy: string;
      cta: string;
      imageAlt: string;
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    copy: string;
    listLabel: string;
    viewProject: string;
    items: Record<ProjectSlug, { title: string; category: string; summary: string }>;
  };
  about: {
    eyebrow: string;
    title: string;
    copy: string;
    valuesEyebrow: string;
    valuesTitle: string;
    flipHint: string;
    flip: string;
    values: [TitledText, TitledText, TitledText];
    servicesEyebrow: string;
    servicesTitle: string;
    services: [TitledText, TitledText, TitledText, TitledText];
    teamEyebrow: string;
    teamTitle: string;
    teamRoles: [string, string, string];
    seeProjects: string;
    workWithUs: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    copy: string;
    /** {availability}, {location} */
    availabilityNote: string;
    elsewhere: string;
  };
  profile: {
    eyebrow: string;
    bio: [string, string];
    locationLabel: string;
    emailLabel: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillGroups: [string, string, string];
    /** Translations for the few skill names that are words, not product names */
    skillTerms: { accessibility: string; testing: string };
    globeHint: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experience: [TimelineText, TimelineText, TimelineText];
    educationEyebrow: string;
    educationTitle: string;
    education: [TimelineText];
    cta: string;
  };
};
