export const contactEmail = "jl@superspaceos.com";
export const contactUrl = `mailto:${contactEmail}`;
export const legalEntityName = "Rosas Baza Consulting SA de CV";
export const appUrl = "https://app.superspaceos.com";
export const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || contactUrl;

export const industries = [
  {
    id: "marketplaces",
    label: "Marketplaces",
    title: "Marketplaces",
    copy: "Run customers, providers, orders, matching, payments and disputes from one system.",
    detail: "Gig and service marketplaces",
    image: "/assets/raw-13.png",
  },
  {
    id: "retail",
    label: "Retail",
    title: "Retail",
    copy: "Connect inventory, teams, orders and service operations around the work that matters.",
    detail: "Modern retail operations",
    image: "/assets/raw-03.png",
  },
  {
    id: "fintech",
    label: "Fintech",
    title: "Fintech",
    copy: "Bring customer operations, controls and service workflows into one operating system.",
    detail: "Financial operations",
    image: "/assets/raw-15.png",
  },
  {
    id: "community",
    label: "Community and Events",
    title: "Community and Events",
    copy: "Coordinate members, programmes, partners and the work behind every experience.",
    detail: "Member-led businesses",
    image: "/assets/raw-20.png",
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    title: "Manufacturing",
    copy: "Make the handoffs between planning, production and service visible and dependable.",
    detail: "Production operations",
    image: "/assets/raw-03.png",
  },
  {
    id: "logistics",
    label: "Logistics and Trade",
    title: "Logistics and Trade",
    copy: "Coordinate movement, exceptions, partners and the decisions that keep work moving.",
    detail: "Trade and logistics",
    image: "/assets/raw-20.png",
  },
  {
    id: "assets",
    label: "IT Assets",
    title: "IT Assets",
    copy: "Model equipment, ownership, requests and lifecycle workflows as one accountable system.",
    detail: "Asset-intensive teams",
    image: "/assets/raw-15.png",
  },
] as const;

export const platformPillars = [
  {
    id: "ontology",
    label: "Ontology",
    href: "/ontology",
    text: "Define your business objects, relationships and rules in a shared model that governs how work gets done.",
    preview: "ontology-panel.png",
    width: 468,
    height: 406,
  },
  {
    id: "operations",
    label: "Operations",
    href: "/operations",
    text: "Give teams a shared view of their work and turn operational decisions into governed actions.",
    preview: "operations-preview.png",
    width: 400,
    height: 437,
  },
  {
    id: "intelligence",
    label: "Intelligence",
    href: "/intelligence",
    text: "Give AI the context to reason about your business and the permissions to act within your rules.",
    preview: "assistant.webp",
    width: 1540,
    height: 1964,
  },
  {
    id: "applications",
    label: "Applications",
    href: "/applications",
    text: "Build workspaces and applications around the records, workflows and permissions your teams already use.",
    preview: "workflow.webp",
    width: 3024,
    height: 1964,
  },
] as const;

// Footer navigation uses the published site and platform destinations.
export const footerGroups = [
  {
    title: "Site",
    links: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  { title: "Platform", links: platformPillars },
  {
    title: "Industries",
    links: [
      { label: "Logistics", href: "/#industry-logistics" },
      { label: "Distribution", href: "/#industry-distribution" },
      { label: "Manufacturing", href: "/#industry-manufacturing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Labs", href: "/labs" },
      { label: "Journal", href: "/journal" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/superspaceai/" },
      { label: "X (Twitter)", href: "https://x.com/superspaceai" },
      { label: "Mail", href: contactUrl },
    ],
  },
  {
    title: "Legal and Trust",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
] as const;
