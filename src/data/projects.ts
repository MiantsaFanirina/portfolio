export type PreviewMode = "iframe" | "image" | "github";
export type ProjectTier = "featured" | "selected" | "archive";
export type CategoryKey =
  | "web"
  | "mobile"
  | "fullstack"
  | "experimental"
  | "opensource";

export interface Localized {
  en: string;
  fr: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: Localized;
  category: Localized;
  categoryKey: CategoryKey;
  year: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewMode: PreviewMode;
  tier: ProjectTier;
  featured?: boolean;
  role?: Localized;
  highlights?: { en: string[]; fr: string[] };
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "healoo",
    slug: "healoo-cabinet-medical",
    title: "Healoo - Cabinet médical",
    description: {
      en: "A team project to manage a multidisciplinary medical practice: appointments, consultations and patient check-in, backed by a shared PostgreSQL database.",
      fr: "Projet d'équipe de gestion d'un cabinet médical pluridisciplinaire : rendez-vous, consultations et accueil des patients, avec une base PostgreSQL partagée.",
    },
    category: { en: "Web - Health / DB", fr: "Web - Santé / BD" },
    categoryKey: "fullstack",
    year: "2026",
    technologies: ["PHP", "PostgreSQL", "Java", "Python", "SQL"],
    githubUrl: "https://github.com/m-sy21/L3I_SAE_C2_Cabinet-Medical",
    liveUrl: "https://healoo.alwaysdata.net",
    previewMode: "iframe",
    tier: "featured",
    featured: true,
    role: { en: "Team member (SAE DB & Network)", fr: "Membre d'équipe (SAÉ BD & Réseau)" },
    highlights: {
      en: [
        "Shared PostgreSQL data model for patients, practitioners and appointments",
        "Web interface for booking and managing consultations",
        "Multi-component project: PHP web app, Java server, Python client",
        "Team delivery with role-based access",
      ],
      fr: [
        "Modèle de données PostgreSQL partagé (patients, praticiens, rendez-vous)",
        "Interface web de prise et gestion des rendez-vous/consultations",
        "Projet multi-composants : web PHP, serveur Java, client Python",
        "Travail d'équipe avec gestion des rôles",
      ],
    },
  },
  {
    id: "pleinmalin",
    slug: "pleinmalin",
    title: "PleinMalin",
    description: {
      en: "A web app to compare fuel prices across France with an interactive map (region → department → city) and geolocation. Built as a team project.",
      fr: "Une application web pour consulter et comparer les prix des carburants en France avec une carte interactive (région → département → ville) et géolocalisation. Projet réalisé en équipe.",
    },
    category: { en: "Web - Full-Stack", fr: "Web - Full-Stack" },
    categoryKey: "web",
    year: "2025–2026",
    technologies: ["PHP", "JavaScript", "CSS", "API", "SVG"],
    githubUrl: "https://github.com/lilsis01234/projet_web",
    liveUrl: "https://projetweb-alpha.vercel.app",
    previewMode: "iframe",
    tier: "featured",
    featured: true,
    role: { en: "Web developer (team of 2)", fr: "Développeuse web (binôme)" },
    images: ["https://opengraph.githubassets.com/1/lilsis01234/projet_web"],
    highlights: {
      en: [
        "Interactive map to browse regions, departments and cities",
        "Fuel price lookup and station details with data integration",
        "Geolocation and search flow for nearby stations",
        "Team project versioned with Git",
      ],
      fr: [
        "Carte interactive pour parcourir régions, départements et villes",
        "Consultation des prix et détails des stations avec intégration de données",
        "Géolocalisation et recherche de stations à proximité",
        "Projet en binôme versionné avec Git",
      ],
    },
  },
  {
    id: "pedomon",
    slug: "pedomon",
    title: "Pedomon",
    description: {
      en: "An Android application that connects physical activity with a virtual companion. The app tracks steps and uses game-like progression to encourage healthy habits.",
      fr: "Une application Android qui relie l'activité physique à un compagnon virtuel. L'application suit les pas et utilise une progression ludique pour encourager de bonnes habitudes.",
    },
    category: { en: "Mobile - Android", fr: "Mobile - Android" },
    categoryKey: "mobile",
    year: "2026",
    technologies: ["Java", "Android", "Gradle", "SQLite/Room"],
    githubUrl: "https://github.com/lilsis01234/Pedomon",
    previewMode: "image",
    tier: "featured",
    featured: true,
    role: {
      en: "Android developer",
      fr: "Développeuse Android",
    },
    images: [
      "/screenshots/pedomon/01_main_initial.png",
      "/screenshots/pedomon/02_how_it_works.png",
      "/screenshots/pedomon/03_shop.png",
      "/screenshots/pedomon/04_history.png",
      "/screenshots/pedomon/05_settings.png",
    ],
    highlights: {
      en: [
        "Step tracking with a background service and device sensors",
        "Local persistence for pet state, wallet and activity history",
        "Structured Android architecture (activities, adapters, database, services)",
        "User-facing screens for history, shop and settings",
      ],
      fr: [
        "Suivi des pas avec service en arrière-plan et capteurs du téléphone",
        "Persistance locale pour l'état du compagnon, le portefeuille et l'historique",
        "Architecture Android structurée (activities, adapters, database, services)",
        "Écrans dédiés à l'historique, la boutique et les paramètres",
      ],
    },
  },
  {
    id: "moba",
    slug: "moba-java",
    title: "M-O-B-A",
    description: {
      en: "A 2D multiplayer strategy game built in Java as a team software engineering project. The project combines game logic, object-oriented design, and collaborative development practices.",
      fr: "Un jeu de stratégie multijoueur en 2D développé en Java dans le cadre d'un projet de génie logiciel en équipe. Le projet combine logique de jeu, conception orientée objet et pratiques de développement collaboratif.",
    },
    category: { en: "Software - Game", fr: "Logiciel - Jeu" },
    categoryKey: "experimental",
    year: "2026",
    technologies: ["Java", "POO", "Git", "Travail d'équipe"],
    githubUrl: "https://github.com/lilsis01234/M-O-B-A",
    previewMode: "image",
    tier: "featured",
    featured: true,
    role: {
      en: "Developer (team project)",
      fr: "Développeuse (projet d'équipe)",
    },
    images: [
      "/screenshots/moba/01-main-menu.png",
      "/screenshots/moba/02-hero-selection-force.png",
      "/screenshots/moba/02-hero-selection-agilite.png",
      "/screenshots/moba/02-hero-selection-intelligence.png",
      "/screenshots/moba/03-loading.png",
      "/screenshots/moba/04-gameplay.png",
      "/screenshots/moba/05-shop.png",
      "/screenshots/moba/06-pause.png",
      "/screenshots/moba/07-aftergame-scoreboard.png",
      "/screenshots/moba/07-aftergame-performance.png",
      "/screenshots/moba/07-aftergame-items.png",
      "/screenshots/moba/07-aftergame-economie.png",
      "/screenshots/moba/07-aftergame-mvp.png",
      "/screenshots/moba/08-gameover.png",
    ],
    highlights: {
      en: [
        "Object-oriented architecture for game entities and mechanics",
        "Collaborative team project with version control",
        "Gameplay systems designed around strategy and player interactions",
        "Academic project ranked among the top projects of the year (see CV)",
      ],
      fr: [
        "Architecture orientée objet pour les entités et mécaniques de jeu",
        "Projet d'équipe collaboratif avec gestion de versions",
        "Systèmes de jeu pensés autour de la stratégie et des interactions",
        "Projet académique classé parmi les meilleurs projets de l'année (voir CV)",
      ],
    },
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getAdjacent = (slug: string) => {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
};
