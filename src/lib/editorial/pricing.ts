/**
 * Commercial terms shown on /pricing. This is the single source for plan
 * cards, notes and the comparison table; change terms here, not in markup.
 * Copy follows the visible Figma layers (14:82). Nothing is added where the
 * design is silent.
 */
export type Plan = {
  /** Stable identifier, matching the Figma component instance. */
  id: "launch" | "operations" | "scale" | "enterprise";
  name: string;
  description: string;
  price: string;
  priceDetail: string;
  deployment: string;
  limits: string[];
  /** Highlighted card. Its background image is still a missing asset. */
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "launch",
    name: "Launch",
    description: "For teams digitizing their first operation.",
    price: "$499",
    priceDetail: "USD / month",
    deployment: "Deployment from $1,000*",
    limits: [
      "15 seats",
      "25,000 active operational objects",
      "10,000 automation runs / month",
      "Up to 200 AI tasks / month **",
    ],
  },
  {
    // The Figma instance is named "Operations"; its visible title reads "Grow".
    id: "operations",
    name: "Grow",
    description: "For teams connecting and automating their operations.",
    price: "$999",
    priceDetail: "USD / month",
    deployment: "Deployment from $1,500*",
    limits: [
      "50 seats",
      "100,000 active operational objects",
      "50,000 automation runs / month",
      "Up to 1,000 AI tasks / month **",
    ],
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    description: "For businesses orchestrating operations at scale.",
    price: "$2,349",
    priceDetail: "USD / month",
    deployment: "Deployment from $3,500*",
    limits: [
      "150 seats",
      "500,000 active operational objects",
      "250,000 automation runs / month",
      "Up to 3,000 AI tasks / month **",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For organizations with unique scale requirements.",
    price: "Custom",
    priceDetail: "Tailored to your business",
    deployment: "Custom deployment",
    limits: ["Flexible seats", "Custom operational capacity", "Custom automation capacity", "Custom AI capacity"],
  },
];

export const pricingNotes = [
  "* Deployment pricing is a starting point. Final pricing depends on the scope and complexity of your operation.",
  "** The number of tasks AI can process may vary depending on their complexity.",
  "All prices in USD, excluding applicable taxes.",
];

export type Rating = "positive" | "caution" | "negative" | "neutral";

export const comparison = {
  title: "Different ways to get things done.",
  text: "Every approach comes with different responsibilities. Here’s how Superspace compares to buying standard software, commissioning a custom project, or building internally.",
  columns: ["Superspace", "SaaS", "Consulting", "Internal Team"],
  rows: [
    {
      label: "Fits your operation",
      cells: [
        ["High", "positive"],
        ["Limited", "caution"],
        ["High", "positive"],
        ["High", "positive"],
      ],
    },
    {
      label: "Platform maintenance",
      cells: [
        ["Included", "positive"],
        ["Included", "positive"],
        ["By agreement", "caution"],
        ["Your team", "negative"],
      ],
    },
    {
      label: "Ongoing changes",
      cells: [
        ["Available", "positive"],
        ["Product dependent", "caution"],
        ["New scope", "negative"],
        ["Your team", "negative"],
      ],
    },
    {
      label: "Technical responsibility",
      cells: [
        ["Low", "positive"],
        ["Low", "positive"],
        ["Varies", "caution"],
        ["High", "negative"],
      ],
    },
    {
      label: "You receive",
      cells: [
        ["Operational capabilities.", "neutral"],
        ["A standard tool.", "neutral"],
        ["A software project.", "neutral"],
        ["A software function.", "neutral"],
      ],
    },
  ] satisfies { label: string; cells: [string, Rating][] }[],
};

export const pricingFaq = {
  title: "A few things to know.",
  items: [
    {
      question: "What is operational deployment?",
      answer:
        "We work with your team to model your business, configure your operational environment and prepare it for use.",
    },
    {
      question: "How is deployment priced?",
      answer:
        "The starting price is shown above. We confirm the final scope and price after discovery, before implementation begins.",
    },
    {
      question: "What are operational objects?",
      answer: "The records that represent your business, such as orders, shipments, products and assets.",
    },
    {
      question: "What if I need more capacity?",
      answer: "Talk to us about additional capacity or a plan that fits your operation.",
    },
  ],
};

export const pricingPage = {
  hero: {
    title: ["Scale your operations,", "not your headcount."],
    text: "Predictable pricing that grows with the work your business does.",
  },
  capabilities: {
    title: "One platform. Every plan.",
    text: "Every plan includes the core capabilities to model, run and automate your business.",
  },
};
