export const contactEmail = "jl@superspaceos.com";
export const contactUrl = `mailto:${contactEmail}`;
export const legalEntityName = "Rosas Baza Consulting SA de CV";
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

// Figma footer (33:2018). Destinations without a page yet (Press resources,
// Investors, Product Hunt) are left out rather than linked to nothing.
export const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/" },
      { label: "Platform", href: "/product" },
      { label: "Intelligence", href: "/intelligence" },
      { label: "Pricing", href: "/pricing" },
      { label: "Ignition", href: "/design-partners" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/company" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal and Trust",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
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
] as const;
