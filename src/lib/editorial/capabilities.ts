/**
 * Capability entries shared by the Product, Pricing and Intelligence grids.
 * Icons are keys into the editorial icon map so content stays serializable.
 */
export type CapabilityIcon =
  | "objects"
  | "rules"
  | "views"
  | "roles"
  | "actions"
  | "intelligence"
  | "exceptions"
  | "activity"
  | "relationships"
  | "files"
  | "integrations"
  | "comments"
  | "tenant"
  | "authorization"
  | "revocation"
  | "audit"
  | "transitions"
  | "validation"
  | "versions"
  | "updates"
  | "cloud"
  | "anywhere"
  | "collaboration";

export type Capability = {
  icon: CapabilityIcon;
  title: string;
  text: string;
  /** Shown after the title, for capabilities that are not generally available. */
  status?: string;
};

/** Product · 05 / Capabilities (68:1592). */
export const productCapabilities: Capability[] = [
  { icon: "objects", title: "Custom objects", text: "Represent the resources that make up your business." },
  { icon: "rules", title: "Rules and workflows", text: "Define and automate your business processes." },
  { icon: "views", title: "Smart views", text: "Organize information around the work at hand." },
  { icon: "roles", title: "Roles and permissions", text: "Control who can access data and perform actions." },
  { icon: "actions", title: "Business actions", text: "Execute operations directly from their context." },
  {
    icon: "intelligence",
    title: "Governed intelligence",
    text: "Give AI the context and capabilities to act within your rules.",
  },
  { icon: "exceptions", title: "Exception management", text: "Identify operational issues that require attention." },
  { icon: "activity", title: "Activity and traceability", text: "See who changed a record, what they did and when." },
  { icon: "relationships", title: "Relationships", text: "Keep operational information meaningfully connected." },
  { icon: "files", title: "Files and attachments", text: "Keep documents connected to operational data." },
  {
    icon: "integrations",
    title: "Integrations and API",
    status: "Coming soon",
    text: "Connect Superspace with your existing systems.",
  },
  { icon: "comments", title: "Comments and context", text: "Keep conversations where the work happens." },
  {
    icon: "tenant",
    title: "Tenant isolation",
    text: "Keep each organization’s records separate in a shared database.",
  },
  {
    icon: "authorization",
    title: "Backend authorization",
    text: "Check permissions on the server before an action runs.",
  },
  {
    icon: "revocation",
    title: "Access revocation",
    text: "Revoke a team member’s permissions by removing the role that grants them.",
  },
  {
    icon: "audit",
    title: "Linked audit events",
    text: "Follow related events to see how an action affected multiple records.",
  },
  {
    icon: "transitions",
    title: "State transitions",
    text: "Define which steps a record can take from its current state.",
  },
  { icon: "validation", title: "Input validation", text: "Check required inputs before an action changes a record." },
  { icon: "versions", title: "Rule versions", text: "Publish a new rule version and control when it takes effect." },
  {
    icon: "updates",
    title: "Managed updates",
    text: "Superspace maintains the platform and rolls out software updates.",
  },
];

/** Pricing · 02 / One platform. Every plan. (19:1201) */
export const planCapabilities: Capability[] = [
  {
    icon: "objects",
    title: "Custom objects",
    text: "Model the entities and relationships that make up your business.",
  },
  { icon: "rules", title: "Business rules", text: "Define how your operations work, evolve and respond to change." },
  {
    icon: "views",
    title: "Operational workspaces",
    text: "Give your team the right interfaces and context to get work done.",
  },
  {
    icon: "roles",
    title: "Roles and permissions",
    text: "Control who can access information and execute business actions.",
  },
  {
    icon: "actions",
    title: "Actions and automation",
    text: "Execute governed actions and automate repetitive operational work.",
  },
  {
    icon: "intelligence",
    title: "Governed intelligence",
    text: "Enable AI to understand your business and act within its rules.",
  },
  { icon: "exceptions", title: "Exception management", text: "Identify operational issues that require attention." },
  {
    icon: "activity",
    title: "Activity and traceability",
    text: "Keep track of operational changes and executed actions.",
  },
  {
    icon: "relationships",
    title: "Shared operational context",
    text: "Connect your people, processes, data and intelligence.",
  },
  {
    icon: "cloud",
    title: "Cloud-based solution",
    text: "Run Superspace without managing on-premise infrastructure or local deployments.",
  },
  {
    icon: "anywhere",
    title: "Access from anywhere",
    text: "Work from anywhere with a shared operational context available across teams and locations.",
  },
  {
    icon: "collaboration",
    title: "Multi-user collaboration",
    text: "Coordinate teams around the same operational data, workflows and actions.",
  },
];

/** Intelligence · 06 / Intelligence with boundaries (98:2174). */
export const governedCapabilities: Capability[] = [
  productCapabilities[3],
  productCapabilities[1],
  productCapabilities[5],
  productCapabilities[7],
];
