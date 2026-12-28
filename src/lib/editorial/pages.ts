import { media, stories, type MediaSlot } from "./media";

/** One tile in an editorial carousel: a visual with its caption underneath. */
type EditorialCaption = { title: string; text: string; meta?: string };
export type EditorialItem = EditorialCaption & { media: MediaSlot };

export const home = {
  hero: {
    title: "Make AI understand how your business works.",
    text: "Deploy reliable, secure AI across your operations without rebuilding business logic for every new application.",
    media: media.homeHero,
  },
  intelligence: {
    title: "Intelligence where your business needs it.",
    text: "From everyday operational decisions to intelligent applications, build on a foundation that understands your business.",
    items: [
      {
        id: "operational",
        title: "Operational Intelligence",
        text: "Detect exceptions, anticipate risks and surface what requires attention.",
      },
      {
        id: "automation",
        title: "Intelligent automations",
        text: "Coordinate actions across your operations within explicit business rules.",
      },
      {
        id: "review",
        title: "Intelligent Copilots",
        text: "Help your teams make decisions and complete complex operational tasks.",
      },
      {
        id: "assistant",
        title: "Connected assistants",
        text: "Give customers and teams access to real operational information.",
      },
    ] as const,
  },
  foundation: {
    title: "One foundation for every intelligent operation.",
    text: "Model your business once. Build applications, automate processes and deploy intelligence on shared operational infrastructure.",
  },
  industries: {
    title: "Intelligence for the industries that keep the world moving.",
    text: "Bring intelligent software to the industries where coordination, precision and timely decisions matter most.",
    items: [
      { id: "logistics", title: "Logistics", text: "Visibility, coordination and exception management." },
      { id: "distribution", title: "Distribution", text: "Orders, inventory and intelligent commercial operations." },
      {
        id: "manufacturing",
        title: "Manufacturing",
        text: "Production visibility, quality and operational efficiency.",
      },
    ],
  },
  institutional: {
    eyebrow: "Beyond the platform",
    title: "Building the foundations of the autonomous enterprise.",
    text: "Today, Superspace helps companies deploy reliable AI across their operations. Our long-term ambition extends toward increasingly autonomous digital and physical operations.",
  },
  partners: {
    title: "Help us shape the future of intelligent operations.",
    text: "We’re inviting ambitious companies to work directly with our founding team, solve their most pressing operational challenges and shape the next generation of enterprise software.",
  },
  stories: {
    title: "Stories.",
    text: "Notes on building autonomous businesses. Product updates, engineering and the ideas behind Superspace.",
    // No article routes exist yet; tiles render without links until they do.
    items: [
      {
        title: "What makes a business autonomous.",
        text: "A closer look at the relationship between operational context, rules and autonomy.",
        meta: "Perspectives",
        media: stories[0],
      },
      {
        title: "Why AI needs an operational foundation.",
        text: "How explicit capabilities and business context can make AI useful in real operations.",
        meta: "Engineering",
        media: stories[1],
      },
      {
        title: "Building around the exceptions.",
        text: "Why operational software should surface what needs attention before it becomes expensive.",
        meta: "Product",
        media: stories[2],
      },
      {
        title: "Designing for the handoff.",
        text: "The best workflows keep context intact as work moves between people and teams.",
        meta: "Product",
        media: stories[3],
      },
    ] satisfies (EditorialItem & { href?: string })[],
  },
};

export const closing = {
  title: "Let’s build your next operation.",
  text: "See what Superspace could look like for your business.",
};

export const product = {
  hero: {
    title: ["One platform.", "Your entire operation."],
    text: "Model your business, connect your data and run your processes on a flexible, fully managed platform.",
    media: media.productHero,
  },
  modeling: {
    title: ["Your business defines", "the software."],
    text: "Build your operational environment around your own data, processes and business rules. Adapt it as your company evolves.",
    items: [
      {
        title: "Model what matters.",
        text: "Represent your business through objects, properties and meaningful relationships.",
        media: media.productModel,
      },
      {
        title: "Define how work happens.",
        text: "Configure states, business rules and actions that reflect your real processes.",
        media: media.productFlow,
      },
      {
        title: "Evolve without rebuilding.",
        text: "Extend your operational model as new processes and requirements emerge.",
      },
      {
        title: "Create the right workspaces.",
        text: "Give every team the views, context and capabilities they need to operate.",
      },
    ] satisfies (EditorialCaption & { media?: MediaSlot })[],
  },
  managed: {
    title: "Software that keeps getting better.",
    text: "Your business runs on a continuously evolving platform. We take care of the technology so you can focus on your operations.",
    points: [
      {
        title: "Always up to date.",
        text: "Benefit from new capabilities, performance improvements and security updates without managing software upgrades yourself.",
      },
      {
        title: "Infrastructure taken care of.",
        text: "We manage the infrastructure and platform maintenance behind your everyday operations.",
      },
      {
        title: "Built to evolve with you.",
        text: "Your operational model can evolve alongside the platform, without maintaining a separate codebase.",
      },
    ],
  },
  kukulkan: {
    title: "Kukulkan. The central engine for orchestrating decisions and actions across human and AI teams.",
    text: "The Kukulkan Ontology Engine connects business data, logic, actions and permissions to enable governed execution across your operations.",
    layers: {
      interaction: {
        title: "Interaction layer",
        text: "Workspaces, automation and intelligence operate on the same shared context, giving people and AI the capabilities to act.",
      },
      engine: {
        title: "Operational engine",
        text: "Kukulkan interprets your business model, evaluates rules and permissions, and executes governed actions.",
      },
      foundation: {
        title: "Business-specific foundation",
        text: "Model the objects, relationships and operational realities that make your business unique.",
      },
    },
  },
  capabilities: {
    title: "Everything you need to operate.",
    text: "A complete set of capabilities for your everyday operations.",
  },
};

export const intelligencePage = {
  hero: {
    title: ["AI that understands how", "your business works."],
    text: "Give AI the operational knowledge, context and capabilities it needs to deliver reliable results across your business.",
    media: media.intelligenceHero,
  },
  models: {
    title: ["Change the model.", "Keep your operational context."],
    text: "Access intelligence from leading AI providers without rebuilding your business knowledge, operational rules or workflows.",
    note: "Provider availability depends on the models and integrations enabled for your organization.",
  },
  frontier: {
    title: ["More tasks completed.", "Fewer mistakes to fix."],
    text: "Structured operational knowledge gives AI the context it needs to complete complex tasks more reliably, reducing errors and unnecessary human intervention.",
  },
  scenario: {
    title: "Intelligence without the overhead.",
    text: "Give AI precise operational context, reduce unnecessary reasoning and get more value from every inference.",
  },
  context: {
    title: "Make every inference count.",
    text: "Give AI precise operational context, reduce unnecessary reasoning and get more value from every inference.",
  },
  reliability: {
    title: "Built for operational decisions.",
    text: "Give AI the context to spot exceptions, check policies, and recognize when information is missing.",
  },
  practice: {
    title: "Intelligence in practice.",
    text: "Explore how AI can solve real operational challenges when it understands the business behind them.",
    items: [
      {
        title: "Preventing costly shipping delays.",
        text: "Identify deadlines and recommend preventive actions before charges accrue.",
        meta: "Logistics",
        media: media.practiceLogistics,
      },
      {
        title: "Keeping production moving.",
        text: "Identify material and equipment constraints before production stalls.",
        meta: "Manufacturing",
        media: media.practiceManufacturing,
      },
      {
        title: "Catching mistakes before they propagate.",
        text: "Identify missing information before processes move forward.",
        meta: "Cross-industry",
      },
      {
        title: "Anticipating inventory shortages.",
        text: "Connect inventory, incoming shipments and customer commitments.",
        meta: "Distribution",
      },
    ] satisfies (EditorialCaption & { media?: MediaSlot })[],
  },
  governed: {
    title: "Intelligence with boundaries.",
    text: "AI operates within the same permissions, business rules and operational constraints as the rest of your organization.",
  },
  closing: {
    title: "Build reliable intelligence on top of your operations.",
    text: "See what Superspace could look like for your business.",
  },
};
