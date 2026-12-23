import { home } from "./pages";
import { media, type EditorialMedia } from "./media";
import { productCapabilities, type Capability } from "./capabilities";

const assets = "/assets/editorial/platform";

export const ontologyHero = {
  title: "A living model of your business.",
  text: "Define the objects, relationships, rules and capabilities that make your business unique. Give every application, workflow and AI agent a shared understanding of how your business works.",
  media: {
    src: `${assets}/ontology-hero.png`,
    width: 3024,
    height: 1964,
    alt: "Superspace Ontology showing the relationships between operational records.",
    figma: "314:12020",
    scale: 2.36,
  },
} satisfies { title: string; text: string; media: EditorialMedia };

export const ontologyMechanism = [
  {
    id: "foundation",
    title: "Give your data business meaning.",
    text: "Bring together information from your existing systems and define the objects, relationships and processes that represent how your business actually works.",
    note: "Custom integrations depend on data access, API availability and vendor policies.",
  },
  {
    id: "engine",
    title: "Turn business knowledge into operational logic.",
    text: "Superspace transforms your business model into a living operational foundation. Kukulkan interprets your definitions, applies business rules and permissions, and enables consistent execution across your operations.",
  },
  {
    id: "interaction",
    title: "One foundation. Endless ways to put it to work.",
    text: "Power workspaces, automations, AI agents and connected applications from the same operational foundation. Every interaction shares the same business context, rules and permissions.",
    note: "Workspaces · Automation · Intelligence · Integrations",
  },
] as const;

export const operationsHero = {
  title: "Bring your entire operation into focus.",
  text: "Connect your people, processes and resources. Know where work stands, what needs attention and what needs to happen next.",
  media: media.homeHero,
};

export const operationsAutomation = [
  {
    id: "automation",
    title: "Keep work moving automatically.",
    text: "Let your business respond to events, deadlines and changing conditions. Automate repetitive tasks and coordinate actions within your business rules.",
  },
  {
    id: "operational",
    title: "Focus on what needs your attention.",
    text: "Surface blocked processes, missing information and upcoming deadlines before they become bigger problems.",
  },
] as const;

export const operationsExtensions = [
  { title: "Resource allocation", text: "Assign people, equipment and resources based on your operational needs." },
  { title: "Scheduling", text: "Coordinate activities, availability and operational commitments." },
  { title: "Approvals", text: "Route decisions to the right people for authorization." },
  { title: "Decision models", text: "Evaluate recurring business decisions against defined criteria." },
] as const;

export const operationsCapabilities: readonly Capability[] = [
  productCapabilities[3],
  productCapabilities[7],
  { icon: "actions", title: "Governed execution", text: "Validate actions against business rules before execution." },
  {
    icon: "collaboration",
    title: "Shared accountability",
    text: "Coordinate responsibilities across teams and processes.",
  },
];

export const applicationsHero = {
  title: "Run your operations on apps that fit.",
  text: "Give every team the tools it needs to get work done, with shared records, control over who can access them, and room to adapt as your business changes.",
  media: {
    src: `${assets}/applications-hero.webp`,
    width: 3024,
    height: 1964,
    alt: "Superspace Apps showing the Discover page and operational apps that teams can install.",
    figma: "370:17774",
    scale: 2.36,
  },
} satisfies { title: string; text: string; media: EditorialMedia };

export const applicationsCapabilities: readonly Capability[] = [
  { icon: "objects", title: "One set of records", text: "Keep teams working from the same data across apps." },
  { icon: "roles", title: "Access by role", text: "Decide who can see records and who can take action." },
  {
    icon: "validation",
    title: "Consistent checks",
    text: "Check required information before an action changes a record.",
  },
  {
    icon: "updates",
    title: "Apps that can change with you",
    text: "Add fields, rules and workflows as your operation changes.",
  },
];

export const intelligenceHero = {
  title: "AI that understands how your business works.",
  text: "Give AI the context to spot exceptions, recommend next steps and propose actions within your business rules.",
  media: media.intelligenceHero,
};

export const intelligenceExamples = home.intelligence.items.map((item) => {
  if (item.id === "operational") {
    return {
      ...item,
      title: "Operational intelligence",
      text: "Surface exceptions, identify risks and help teams prioritize what needs attention.",
    };
  }
  if (item.id === "automation") {
    return { ...item, text: "Combine AI assistance with governed business rules and workflows." };
  }
  return item;
});

export const intelligenceSecurity: readonly Capability[] = [
  {
    icon: "roles",
    title: "Access scoped to each task",
    text: "The agent works with the records made available for each task.",
  },
  {
    icon: "authorization",
    title: "Permissions enforced by the platform",
    text: "Superspace checks permissions, business rules, and workflow state before an action runs.",
  },
  { icon: "audit", title: "Traceable actions", text: "See what ran, who or what initiated it, and when." },
];
