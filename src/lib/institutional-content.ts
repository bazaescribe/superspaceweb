import { routing } from "../i18n/routing.ts";

export type ContentLocale = (typeof routing.locales)[number];
export type ContentStatus = "draft" | "published";
export type ResearchMaturity = "exploration" | "experimental" | "pilot" | "production" | "concluded";

export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string };

export type Publication = {
  slug: string;
  locale: ContentLocale;
  title: string;
  description: string;
  author: string;
  category: string;
  status: ContentStatus;
  featured: boolean;
  publishedAt?: string;
  updatedAt?: string;
  tags: string[];
  relatedProjects: string[];
  coverImage?: string;
  coverAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  body: ContentBlock[];
};

export type ResearchProject = {
  slug: string;
  locale: ContentLocale;
  experimentId: string;
  title: string;
  description: string;
  direction: string;
  question: string;
  hypothesis?: string;
  maturity: ResearchMaturity;
  status: ContentStatus;
  startedAt?: string;
  updatedAt?: string;
  architecture: ContentBlock[];
  methodology: ContentBlock[];
  findings: ContentBlock[];
  limitations: ContentBlock[];
  applications: ContentBlock[];
  updates: { date: string; title: string; blocks: ContentBlock[] }[];
  relatedArticles: string[];
  platformPath?: string;
};

export type CulturalInput = {
  title: string;
  creator: string;
  type: "book" | "paper" | "album" | "playlist" | "film" | "documentary" | "essay" | "podcast" | "software" | "other";
  url: string;
  year?: number;
  image?: string;
  imageAlt?: string;
  annotation?: string;
  contributor?: string;
  addedAt?: string;
  featured?: boolean;
  visible?: boolean;
};

const publications: Publication[] = [
  {
    slug: "what-were-building-in-2027",
    locale: "en",
    title: "What We're Building in 2027",
    description: "An unpublished founder letter about Superspace's work and direction for 2027.",
    author: "José Luis Rosas Baza",
    category: "Founder Letters",
    status: "draft",
    featured: false,
    tags: [],
    relatedProjects: [],
    body: [
      { type: "quote", text: "Founder draft. Final copy requires founder review and approval." },
      { type: "heading", text: "Where we are" },
      { type: "heading", text: "What we learned" },
      { type: "heading", text: "What we are building" },
      { type: "heading", text: "Why it matters" },
      { type: "heading", text: "What comes next" },
    ],
  },
  {
    slug: "what-were-building-in-2027",
    locale: "es",
    title: "Lo que estamos construyendo en 2027",
    description: "Una carta del fundador, aún sin publicar, sobre el trabajo y la dirección de Superspace para 2027.",
    author: "José Luis Rosas Baza",
    category: "Cartas del fundador",
    status: "draft",
    featured: false,
    tags: [],
    relatedProjects: [],
    body: [
      { type: "quote", text: "Borrador del fundador. El texto final requiere su revisión y aprobación." },
      { type: "heading", text: "Dónde estamos" },
      { type: "heading", text: "Lo que aprendimos" },
      { type: "heading", text: "Lo que estamos construyendo" },
      { type: "heading", text: "Por qué importa" },
      { type: "heading", text: "Lo que sigue" },
    ],
  },
];

/** Add research projects only when evidence supports their public claims. */
const researchProjects: ResearchProject[] = [];

/** Add only founder-approved cultural entries. */
export const culturalInputs: CulturalInput[] = [];

export const researchDirections = [
  ["Machine Perception", "Computer vision, multimodal observation, and interpretation of physical operations."],
  ["Natural Interfaces", "Voice, generative interfaces, and other ways to work with enterprise systems."],
  ["Connected Operations", "Sensors, telemetry, connected machinery, and physical operational events."],
  ["Computational Simulation", "Operational models, scenario evaluation, and possible operational futures."],
  ["Autonomous Systems", "Governed reasoning, decisions, coordination, and execution within operations."],
  ["Physical Autonomy", "Robotics and the connection between operational systems and physical execution."],
] as const;

export const maturityStates = [
  ["Exploration", "A question or direction being considered."],
  ["Experimental", "A functional prototype or experimental system exists."],
  ["Pilot", "The technology is being evaluated in a real operation."],
  ["Production", "The resulting capability is commercially supported."],
  ["Concluded", "The experiment has ended, with or without productization."],
] as const;

export function draftsAreVisible() {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.CONTENT_INCLUDE_DRAFTS === "true"
  );
}

export function getPublications(locale: string, options: { publishedOnly?: boolean } = {}) {
  const includeDrafts = !options.publishedOnly && draftsAreVisible();
  return publications.filter((item) => item.locale === locale && (item.status === "published" || includeDrafts));
}

export function getPublication(locale: string, slug: string, options: { publishedOnly?: boolean } = {}) {
  return getPublications(locale, options).find((item) => item.slug === slug);
}

export function getFeaturedPublications(locale: string) {
  return getPublications(locale, { publishedOnly: true }).filter((item) => item.featured);
}

export function getPublicationLocales(slug: string, options: { publishedOnly?: boolean } = {}) {
  return routing.locales.filter((locale) => getPublication(locale, slug, options));
}

export function getPublicationStaticParams() {
  return routing.locales.flatMap((locale) => getPublications(locale).map(({ slug }) => ({ locale, slug })));
}

export function getResearchProjects(locale: string, options: { publishedOnly?: boolean } = {}) {
  const includeDrafts = !options.publishedOnly && draftsAreVisible();
  return researchProjects.filter((item) => item.locale === locale && (item.status === "published" || includeDrafts));
}

export function getResearchProject(locale: string, slug: string, options: { publishedOnly?: boolean } = {}) {
  return getResearchProjects(locale, options).find((item) => item.slug === slug);
}

export function getResearchProjectLocales(slug: string, options: { publishedOnly?: boolean } = {}) {
  return routing.locales.filter((locale) => getResearchProject(locale, slug, options));
}

export function getResearchProjectStaticParams() {
  return routing.locales.flatMap((locale) => getResearchProjects(locale).map(({ slug }) => ({ locale, slug })));
}

export function getFeaturedInputs() {
  return culturalInputs.filter((item) => item.visible && item.featured).slice(0, 6);
}
