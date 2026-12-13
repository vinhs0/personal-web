import type { Dictionary } from "@/app/_lib/i18n/dictionary";

export const fr: Dictionary = {
  meta: {
    siteTitle: "{name} — {role}",
    siteDescription:
      "Portfolio de {name}, développeur full-stack qui conçoit des produits web rapides et accessibles.",
    aboutDescription: "Qui nous sommes, ce qui compte pour nous et notre façon de travailler.",
    contactDescription: "Contacter {name}.",
    profileDescription:
      "{name} — {role}. Compétences, expérience et formation.",
    projectsDescription: "Une sélection d’applications web, de sites et de systèmes backend.",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    profile: "Profil",
    projects: "Projets",
    contact: "Contact",
    hireMe: "Me recruter",
    mainLabel: "Principale",
    footerLabel: "Pied de page",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleTheme: "Basculer entre thème clair et sombre",
    toggleThemeTitle: "Changer de thème",
    language: "Langue",
  },
  owner: {
    role: "Développeur Full-stack",
    location: "Hô-Chi-Minh-Ville, Viêt Nam",
    availability: "Disponible pour des missions freelance et des postes à temps plein",
    tagline:
      "Je conçois et développe des produits web rapides et accessibles, de la base de données jusqu’au dernier pixel.",
  },
  social: { email: "E-mail" },
  home: {
    greeting: "Bonjour, je suis {name}.",
    headline: "Je construis pour le web.",
    seeWork: "Voir mes réalisations",
    viewProfile: "Voir le profil",
    highlightsLabel: "Chiffres clés",
    stats: [
      "années à créer pour le web",
      "projets mis en production",
      "clients fidèles et satisfaits",
    ],
    featuredEyebrow: "Réalisations choisies",
    featuredTitle: "Quelques projets dont je suis fier.",
    allProjects: "Tous les projets",
  },
  showcase: {
    label: "Faire connaissance",
    previous: "Précédent",
    next: "Suivant",
    chooseSlide: "Choisir une diapositive",
    show: "Afficher {name}",
    pause: "Mettre en pause la rotation automatique",
    play: "Relancer la rotation automatique",
    status: "Diapositive {n} sur {count} : {name}",
    slideLabel: "{n} sur {count} : {name}",
    profile: {
      eyebrow: "À propos de moi",
      copy: "{role} basé à {location}.",
      cta: "Voir le profil",
      imageAlt: "Portrait de {name}",
    },
    projects: {
      eyebrow: "Mes réalisations",
      title: "Projets",
      copy: "Applications web, tableaux de bord, API et design systems que j’ai conçus et livrés.",
      cta: "Voir les projets",
      imageAlt: "Un collage d’écrans issus de mes projets",
    },
  },
  projects: {
    eyebrow: "Projets",
    title: "Ce que j’ai conçu, développé et livré.",
    copy: "Un mélange de projets clients, d’outils internes et de projets open source — chacun résolvant un vrai problème pour de vraies personnes.",
    listLabel: "Liste des projets",
    viewProject: "Voir le projet",
    items: {
      "learning-platform": {
        title: "Plateforme d’apprentissage en cohortes",
        category: "Application web",
        summary:
          "Une place de marché de cours avec des cohortes en direct, des tableaux de bord pour les apprenants et des parcours de relecture par des mentors. Rapide et accessible dès le premier jour.",
      },
      "inventory-dashboard": {
        title: "Tableau de bord des stocks",
        category: "Outil interne",
        summary:
          "Un suivi des stocks en temps réel sur quatre entrepôts, qui remplace un enchevêtrement de tableurs par une vue unique et fiable.",
      },
      "booking-app": {
        title: "Application de réservation de studios",
        category: "Web mobile",
        summary:
          "Un parcours de réservation pensé pour le mobile pour une chaîne de studios créatifs, qui réduit les absences grâce aux rappels et aux reports simplifiés.",
      },
      "api-gateway": {
        title: "Passerelle API de paiement",
        category: "Backend",
        summary:
          "Une passerelle REST typée qui réunit trois prestataires de paiement derrière une seule interface, avec une journalisation d’audit complète.",
      },
      "brand-site": {
        title: "Site de marque d’un torréfacteur",
        category: "Site marketing",
        summary:
          "Une boutique au ton éditorial avec un CMS headless, pour que l’équipe publie de nouvelles origines sans toucher au code.",
      },
      "design-system": {
        title: "Design system de composants",
        category: "Open source",
        summary:
          "Une bibliothèque de composants React personnalisable, avec tokens, documentation et tests de régression visuelle, utilisée dans cinq produits.",
      },
    },
  },
  about: {
    eyebrow: "À propos",
    title: "Un petit studio attentif aux détails.",
    copy: "Nous sommes une équipe resserrée de développeurs et de designers qui accompagne fondateurs et entreprises en croissance pour transformer leurs idées en logiciels fiables. Pas de transmission dans le vide : les personnes avec qui vous échangez sont celles qui construisent.",
    valuesEyebrow: "Nos valeurs",
    valuesTitle: "Notre façon de travailler.",
    flipHint: "Touchez une carte pour la retourner.",
    flip: "retourner",
    values: [
      {
        title: "La clarté avant tout",
        description:
          "Nous formulons le problème avant d’écrire du code, pour que tout le monde s’accorde sur ce que « terminé » veut dire.",
      },
      {
        title: "Livrer par petites étapes",
        description:
          "Des démos hebdomadaires et des boucles de retour courtes gardent les projets transparents et les surprises minimes.",
      },
      {
        title: "Conçu pour durer",
        description:
          "Accessible, testé, documenté. Nous laissons le code en meilleur état que nous l’avons trouvé.",
      },
    ],
    servicesEyebrow: "Services",
    servicesTitle: "Comment nous pouvons vous aider.",
    services: [
      {
        title: "Applications web",
        description:
          "Tableaux de bord, portails et produits SaaS à l’architecture soignée et aux interfaces rapides.",
      },
      {
        title: "Sites marketing",
        description:
          "Des sites centrés sur le contenu, qui se chargent instantanément et que votre équipe met à jour facilement.",
      },
      {
        title: "API et backends",
        description:
          "Des services, intégrations et modèles de données fiables, pensés pour évoluer avec vous.",
      },
      {
        title: "Conseil produit",
        description:
          "Audits techniques, feuilles de route et aide concrète pour débloquer un projet à l’arrêt.",
      },
    ],
    teamEyebrow: "L’équipe",
    teamTitle: "Les personnes derrière le travail.",
    teamRoles: ["Fondateur · Développeur Full-stack", "Designer produit", "Ingénieur backend"],
    seeProjects: "Voir nos projets",
    workWithUs: "Travailler avec nous",
  },
  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose ensemble.",
    copy: "Parlez-moi un peu de votre projet, de vos délais et de votre budget. Je réponds généralement sous deux jours ouvrés.",
    availabilityNote:
      "{availability}. Basé à {location} et heureux de travailler à distance, quel que soit le fuseau horaire.",
    elsewhere: "Ailleurs",
  },
  profile: {
    eyebrow: "Profil",
    bio: [
      "Je suis un développeur full-stack qui aime tout le parcours d’un produit : esquisser le modèle de données, façonner l’API et peaufiner l’interface jusqu’à ce qu’elle paraisse évidente.",
      "Ces derniers temps, je me concentre sur les React Server Components, les backends typés de bout en bout et les déploiements conteneurisés qui rendent les mises en production ennuyeuses, dans le bon sens du terme.",
    ],
    locationLabel: "lieu",
    emailLabel: "e-mail",
    skillsEyebrow: "Compétences",
    skillsTitle: "Les outils que j’utilise.",
    skillGroups: ["Frontend", "Backend", "Outillage"],
    skillTerms: { accessibility: "Accessibilité", testing: "Tests" },
    globeHint: "faites tourner le globe ↻",
    experienceEyebrow: "Expérience",
    experienceTitle: "Où j’ai travaillé.",
    experience: [
      {
        period: "2024 — Aujourd’hui",
        title: "Fondateur et développeur principal",
        place: "Studio indépendant",
        description:
          "Je pilote la livraison d’applications web pour mes clients de bout en bout, des ateliers de cadrage jusqu’à la mise en production.",
      },
      {
        period: "2022 — 2024",
        title: "Développeur Full-stack",
        place: "Éditeur de produits",
        description:
          "J’ai développé des fonctionnalités pour les clients et des outils internes, et introduit un design system partagé entre les équipes.",
      },
      {
        period: "2020 — 2022",
        title: "Développeur Frontend",
        place: "Agence digitale",
        description:
          "J’ai livré des sites marketing et des boutiques en ligne pour des marques du commerce de détail et de l’hôtellerie.",
      },
    ],
    educationEyebrow: "Formation",
    educationTitle: "Où j’ai appris.",
    education: [
      {
        period: "2016 — 2020",
        title: "Licence en informatique",
        place: "Université",
        description:
          "Spécialisation en génie logiciel, bases de données et interaction homme-machine.",
      },
    ],
    cta: "Travaillons ensemble",
  },
};
