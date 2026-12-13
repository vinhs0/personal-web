import type { Dictionary } from "@/app/_lib/i18n/dictionary";

export const es: Dictionary = {
  meta: {
    siteTitle: "{name} — {role}",
    siteDescription:
      "Portafolio de {name}, desarrollador full-stack que crea productos web rápidos y accesibles.",
    aboutDescription: "Quiénes somos, qué valoramos y cómo trabajamos.",
    contactDescription: "Ponte en contacto con {name}.",
    profileDescription:
      "{name} — {role}. Habilidades, experiencia y formación.",
    projectsDescription: "Una selección de aplicaciones web, sitios y sistemas backend.",
  },
  nav: {
    home: "Inicio",
    about: "Nosotros",
    profile: "Perfil",
    projects: "Proyectos",
    contact: "Contacto",
    hireMe: "Contrátame",
    mainLabel: "Principal",
    footerLabel: "Pie de página",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    toggleTheme: "Cambiar entre tema claro y oscuro",
    toggleThemeTitle: "Cambiar tema",
    language: "Idioma",
  },
  owner: {
    role: "Desarrollador Full-stack",
    location: "Ciudad Ho Chi Minh, Vietnam",
    availability: "Disponible para proyectos freelance y puestos a tiempo completo",
    tagline:
      "Diseño y construyo productos web rápidos y accesibles, desde la base de datos hasta el último píxel.",
  },
  social: { email: "Correo" },
  home: {
    greeting: "Hola, soy {name}.",
    headline: "Construyo para la web.",
    seeWork: "Ver mi trabajo",
    viewProfile: "Ver perfil",
    highlightsLabel: "Datos destacados",
    stats: [
      "años creando para la web",
      "proyectos lanzados a producción",
      "clientes satisfechos a largo plazo",
    ],
    featuredEyebrow: "Trabajo destacado",
    featuredTitle: "Algunos proyectos de los que estoy orgulloso.",
    allProjects: "Todos los proyectos",
  },
  showcase: {
    label: "Conóceme",
    previous: "Anterior",
    next: "Siguiente",
    chooseSlide: "Elegir diapositiva",
    show: "Mostrar {name}",
    pause: "Pausar la rotación automática",
    play: "Reanudar la rotación automática",
    status: "Mostrando {n} de {count}: {name}",
    slideLabel: "{n} de {count}: {name}",
    profile: {
      eyebrow: "Sobre mí",
      copy: "{role} con base en {location}.",
      cta: "Ver perfil",
      imageAlt: "Retrato de {name}",
    },
    projects: {
      eyebrow: "Mi trabajo",
      title: "Proyectos",
      copy: "Aplicaciones web, paneles, APIs y sistemas de diseño que he creado y lanzado.",
      cta: "Ver proyectos",
      imageAlt: "Un collage de pantallas de mis proyectos",
    },
  },
  projects: {
    eyebrow: "Proyectos",
    title: "Lo que he diseñado, construido y lanzado.",
    copy: "Una mezcla de trabajo para clientes, herramientas internas y proyectos de código abierto, cada uno resolviendo un problema real para personas reales.",
    listLabel: "Lista de proyectos",
    viewProject: "Ver proyecto",
    items: {
      "learning-platform": {
        title: "Plataforma de aprendizaje por cohortes",
        category: "Aplicación web",
        summary:
          "Un mercado de cursos con cohortes en vivo, paneles para estudiantes y flujos de revisión con mentores. Rápida y accesible desde el primer día.",
      },
      "inventory-dashboard": {
        title: "Panel de análisis de inventario",
        category: "Herramienta interna",
        summary:
          "Seguimiento de stock en tiempo real en cuatro almacenes, que sustituye un enredo de hojas de cálculo por una vista única y fiable.",
      },
      "booking-app": {
        title: "App de reservas para estudios",
        category: "Web móvil",
        summary:
          "Un flujo de reservas pensado para móvil para una cadena de estudios creativos, que reduce las ausencias con recordatorios y cambios de cita sencillos.",
      },
      "api-gateway": {
        title: "Pasarela de API de pagos",
        category: "Backend",
        summary:
          "Una pasarela REST tipada que unificó tres proveedores de pago tras una sola interfaz con registro de auditoría completo.",
      },
      "brand-site": {
        title: "Sitio de marca para un tostador de café",
        category: "Sitio de marketing",
        summary:
          "Una tienda de estilo editorial con un CMS headless para que el equipo publique nuevos orígenes sin tocar código.",
      },
      "design-system": {
        title: "Sistema de diseño de componentes",
        category: "Código abierto",
        summary:
          "Una biblioteca de componentes React personalizable, con tokens, documentación y pruebas de regresión visual, usada en cinco productos.",
      },
    },
  },
  about: {
    eyebrow: "Nosotros",
    title: "Un pequeño estudio que cuida los detalles.",
    copy: "Somos un equipo compacto de desarrolladores y diseñadores que colabora con fundadores y empresas en crecimiento para convertir ideas en software fiable. Nada de entregas al vacío: las personas con las que hablas son las que construyen.",
    valuesEyebrow: "Lo que valoramos",
    valuesTitle: "Cómo nos gusta trabajar.",
    flipHint: "Toca una tarjeta para darle la vuelta.",
    flip: "girar",
    values: [
      {
        title: "Claridad ante todo",
        description:
          "Escribimos el problema antes de escribir código, para que todos estemos de acuerdo en qué significa «terminado».",
      },
      {
        title: "Avanzar en pasos pequeños",
        description:
          "Demos semanales y ciclos de feedback cortos mantienen los proyectos transparentes y las sorpresas pequeñas.",
      },
      {
        title: "Hecho para durar",
        description:
          "Accesible, probado y documentado. Dejamos el código mejor de lo que lo encontramos.",
      },
    ],
    servicesEyebrow: "Servicios",
    servicesTitle: "En qué podemos ayudarte.",
    services: [
      {
        title: "Aplicaciones web",
        description:
          "Paneles, portales y productos SaaS con una arquitectura limpia e interfaces rápidas.",
      },
      {
        title: "Sitios de marketing",
        description:
          "Sitios centrados en el contenido que cargan al instante y que tu equipo puede actualizar fácilmente.",
      },
      {
        title: "APIs y backends",
        description:
          "Servicios, integraciones y modelos de datos fiables, diseñados para crecer contigo.",
      },
      {
        title: "Consultoría de producto",
        description:
          "Auditorías técnicas, hojas de ruta y ayuda práctica para desbloquear un proyecto estancado.",
      },
    ],
    teamEyebrow: "El equipo",
    teamTitle: "Las personas detrás del trabajo.",
    teamRoles: ["Fundador · Desarrollador Full-stack", "Diseñadora de producto", "Ingeniero Backend"],
    seeProjects: "Ver nuestros proyectos",
    workWithUs: "Trabaja con nosotros",
  },
  contact: {
    eyebrow: "Contacto",
    title: "Construyamos algo juntos.",
    copy: "Cuéntame un poco sobre tu proyecto, plazos y presupuesto. Normalmente respondo en dos días laborables.",
    availabilityNote:
      "{availability}. Con base en {location} y encantado de trabajar en remoto en cualquier zona horaria.",
    elsewhere: "En otros sitios",
  },
  profile: {
    eyebrow: "Perfil",
    bio: [
      "Soy un desarrollador full-stack que disfruta de todo el recorrido de un producto: esbozar el modelo de datos, dar forma a la API y pulir la interfaz hasta que resulte natural.",
      "Últimamente me he centrado en React Server Components, backends con tipado seguro y despliegues en contenedores que hacen que lanzar sea aburrido, en el mejor sentido.",
    ],
    locationLabel: "ubicación",
    emailLabel: "correo",
    skillsEyebrow: "Habilidades",
    skillsTitle: "Las herramientas que uso.",
    skillGroups: ["Frontend", "Backend", "Herramientas"],
    skillTerms: { accessibility: "Accesibilidad", testing: "Pruebas" },
    globeHint: "arrastra el globo ↻",
    experienceEyebrow: "Experiencia",
    experienceTitle: "Dónde he trabajado.",
    experience: [
      {
        period: "2024 — Actualidad",
        title: "Fundador y desarrollador principal",
        place: "Estudio independiente",
        description:
          "Dirijo la entrega de aplicaciones web para clientes de principio a fin, desde los talleres de descubrimiento hasta el despliegue en producción.",
      },
      {
        period: "2022 — 2024",
        title: "Desarrollador Full-stack",
        place: "Empresa de producto",
        description:
          "Desarrollé funcionalidades para clientes y herramientas internas; introduje un sistema de diseño compartido entre equipos.",
      },
      {
        period: "2020 — 2022",
        title: "Desarrollador Frontend",
        place: "Agencia digital",
        description:
          "Lancé sitios de marketing y tiendas online para marcas del comercio minorista y la hostelería.",
      },
    ],
    educationEyebrow: "Formación",
    educationTitle: "Dónde aprendí.",
    education: [
      {
        period: "2016 — 2020",
        title: "Grado en Ciencias de la Computación",
        place: "Universidad",
        description:
          "Centrado en ingeniería de software, bases de datos e interacción persona-ordenador.",
      },
    ],
    cta: "Trabajemos juntos",
  },
};
