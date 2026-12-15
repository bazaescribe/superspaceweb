import { media, stories, type MediaSlot } from "./media";

/** One tile in an editorial carousel: a visual with its caption underneath. */
export type EditorialItem = { title: string; text: string; meta?: string; media: MediaSlot };

export const home = {
  hero: {
    title: "The operating platform for autonomous businesses.",
    text: "Model your business, run your operations and put AI to work on a single, governed platform.",
    media: media.homeHero,
  },
  foundation: {
    title: ["One shared foundation.", "Built around your business."],
    text: "Your objects, your processes, your people. One operational context.",
    items: [
      {
        title: "Model your business.",
        text: "Define the objects, data and relationships that make up your operation.",
        media: media.foundationModel,
      },
      {
        title: "Define your processes.",
        text: "Establish how work happens through rules, states and actions.",
        media: media.foundationProcess,
      },
      {
        title: "Bring your team.",
        text: "Give everyone the context, permissions and tools they need to operate.",
        media: media.foundationTeam,
      },
    ] satisfies EditorialItem[],
  },
  intelligence: {
    title: "AI that operates within your rules.",
    text: "Give AI the context to understand your business and the governed capabilities to act within it.",
    governance: {
      title: "Deterministic governance.",
      text: "Define the capabilities AI can use. Every action is evaluated against your business rules and permissions, dramatically reducing the risk of hallucinations.",
      media: media.governance,
    },
    models: {
      title: "Leverage the best models.",
      text: "Keep your operational foundation independent of the model you choose for each task.",
      media: media.models,
    },
  },
  operations: {
    title: ["Scale your business,", "not its complexity."],
    text: "Build operations that become more autonomous as your business grows.",
    items: [
      {
        title: "Know what needs attention",
        text: "Surface operational exceptions before they become expensive problems.",
        media: media.attention,
      },
      {
        title: "Connect your entire operation",
        text: "Understand how resources, people and processes relate to one another.",
        media: media.connect,
      },
      {
        title: "Turn decisions into actions",
        text: "Execute business actions directly from their operational context.",
        media: media.actions,
      },
    ] satisfies EditorialItem[],
  },
  industries: {
    title: "Software that adapts to how you operate.",
    text: "Superspace brings proven workflows to your operation and adapts them to your data, teams, and rules. See how the same workflow can assign drivers to deliveries, machines to production jobs, or teams to service requests.",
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
        media: media.productEvolve,
      },
      {
        title: "Create the right workspaces.",
        text: "Give every team the views, context and capabilities they need to operate.",
        media: media.productWorkspaces,
      },
    ] satisfies EditorialItem[],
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
        media: media.practiceMistakes,
      },
      {
        title: "Anticipating inventory shortages.",
        text: "Connect inventory, incoming shipments and customer commitments.",
        meta: "Distribution",
        media: media.practiceInventory,
      },
    ] satisfies EditorialItem[],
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
