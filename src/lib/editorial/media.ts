/**
 * Marketing imagery, kept apart from the components that place it so a
 * platform update only replaces a file or an entry here.
 *
 * Every entry is exported from the approved Figma compositions. `scale` is the
 * pixel density of the current file relative to its Figma frame; anything
 * below 2 still needs a Retina export (see docs/editorial/integration-report.md).
 */
export type EditorialMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Lossless variants for screenshots whose fine UI text needs exact pixels. */
  losslessSources?: readonly { src: string; width: number }[];
  /** Figma node the asset was exported from. */
  figma: string;
  scale: number;
};

/** A visual whose Figma export was clipped or unavailable. Rendered as an honest gap, never a substitute. */
export type MissingMedia = { missing: true; figma: string; width: number; height: number; reason: string };

export type MediaSlot = EditorialMedia | MissingMedia;

export const isMissing = (media: MediaSlot): media is MissingMedia => "missing" in media;

const asset = (name: string) => `/assets/editorial/${name}.png`;

const losslessHero = (name: string) =>
  [1280, 2560, 3840].map((width) => ({ src: `/assets/editorial/${name}-${width}.webp`, width }));

export const media = {
  homeHero: {
    src: "/assets/editorial/home/participations.png",
    width: 3024,
    height: 1964,
    alt: "Superspace Launchpad showing the Participations collection, items needing attention and distribution trends",
    figma: "6:11",
    scale: 2.36,
  },
  productHero: {
    src: asset("product-hero"),
    losslessSources: losslessHero("product-hero"),
    width: 4096,
    height: 2660,
    alt: "Superspace Data workspace showing the Customers collection as a table of 1,248 records",
    figma: "68:541",
    scale: 3.2,
  },
  intelligenceHero: {
    src: asset("intelligence-hero"),
    losslessSources: losslessHero("intelligence-hero"),
    width: 4096,
    height: 2660,
    alt: "Superspace Intelligence chat reviewing two proposed driver assignments for overdue orders before they are applied",
    figma: "98:631",
    scale: 3.2,
  },
  foundationModel: {
    src: asset("home-foundation-model"),
    width: 600,
    height: 400,
    alt: "Participations object settings with its details, fields and automations",
    figma: "6:456",
    scale: 1,
  },
  foundationProcess: {
    src: asset("home-foundation-process"),
    width: 600,
    height: 400,
    alt: "Automation that assigns a received participation to the dispatch team",
    figma: "6:497",
    scale: 1,
  },
  governance: {
    src: asset("home-governance"),
    width: 846,
    height: 559,
    alt: "Superspace Intelligence reviewing overdue orders and proposing two driver assignments for approval",
    figma: "11:81",
    scale: 1,
  },
  models: {
    src: asset("home-models"),
    width: 411,
    height: 559,
    alt: "Logos of AI model providers",
    figma: "11:102",
    scale: 1,
  },
  attention: {
    src: asset("home-attention"),
    width: 480,
    height: 576,
    alt: "Home screen listing operational exceptions sorted by priority",
    figma: "39:2299",
    scale: 1,
  },
  connect: {
    src: asset("home-connect"),
    width: 480,
    height: 576,
    alt: "Participations collection with distribution and trends",
    figma: "40:255",
    scale: 1,
  },
  productModel: {
    src: asset("product-model"),
    width: 600,
    height: 400,
    alt: "Container object with its fields, properties and relationships",
    figma: "68:548",
    scale: 1,
  },
  productFlow: {
    src: asset("product-flow"),
    width: 600,
    height: 400,
    alt: "Release container flow with its conditions and resulting action",
    figma: "68:592",
    scale: 1,
  },
  practiceLogistics: {
    src: asset("practice-logistics"),
    width: 600,
    height: 400,
    alt: "Pickup appointments recommended before free time ends",
    figma: "103:6828",
    scale: 1,
  },
  practiceManufacturing: {
    src: asset("practice-manufacturing"),
    width: 600,
    height: 400,
    alt: "Line 2 production plan with a material shortage and equipment in maintenance",
    figma: "103:6872",
    scale: 1,
  },
} satisfies Record<string, MediaSlot>;

export const stories = ["37:2262", "37:2269", "37:2276", "37:2283"].map((figma, index) => ({
  src: `/assets/editorial/story-${index + 1}.png`,
  width: 600,
  height: 600,
  alt: "",
  figma,
  scale: 600 / 296,
})) satisfies EditorialMedia[];
