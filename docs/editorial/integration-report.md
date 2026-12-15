# Editorial system integration

Source: Figma file `FxntoqdjiDEBmw4D0gECuO` (Superspace Website), desktop frames Home `4:136`, Product `68:510`,
Intelligence `98:600`, Pricing `14:82`. Structure and copy were read from the visible layers with the Figma
desktop MCP server (`get_metadata`, `get_screenshot`, `get_variable_defs`). Layer names are stale in several
places, so copy follows the rendered text, not the layer name.

Branch base: `origin/main` (`ccd45c0`, identical to `origin/marketing-overhaul`), merged with
`feat/intelligence-page` (PR #7). The local checkout's uncommitted work equals `origin/marketing-overhaul` plus
untracked `Complex Gradients` backgrounds, which are not used by this change.

## Reconciliation matrix

| Figma section | Implementation | Class |
| --- | --- | --- |
| Navigation `4:137` | `components/header.tsx` (links: Platform, Intelligence, Pricing, Now) | REFACTOR |
| Hero (all pages) | `editorial/primitives.tsx` → `PageHero` + product image | CREATE |
| Section heading | `SectionHeading` | CREATE |
| Shared foundation `4:227`, Modeling `68:542`, In practice `98:1810` | `EditorialCarousel` 600 × 400 + `EditorialTile` | CREATE |
| Self-driving operations `4:325` | `EditorialCarousel` 480 × 576 | CREATE |
| Intelligence pair `4:282` | `.pair` 8/4 columns + `MediaFrame` | CREATE |
| Industries `4:381` | `components/workflow-examples.tsx` (tabs, shader light, mockups) | REUSE |
| Stories `11:140`, Article Tile `37:2261` | `ArticleGrid` / `ArticleTile` | CREATE |
| Call to action | `FinalCTA` | CREATE (replaces footer CTA on these pages) |
| Footer `33:2018` | `components/footer.tsx`, `lib/site.ts` link groups and copy | REFACTOR (links/copy only) |
| Managed platform `68:745`, Kukulkan `68:1525` | `editorial/isometric-stack.tsx` (layers as data) | CREATE |
| Capabilities `68:1592`, `19:1201`, `98:2174` | `FeatureGrid` + `lib/editorial/capabilities.ts` | CREATE |
| Model independence `98:1148` | provider wordmarks from Figma | CREATE |
| Charts `98:1347`, `132:924`, `98:1576`, `132:1047` | `editorial/charts/*` + `lib/editorial/research.ts` | CREATE |
| Pricing Plan Card `14:99` | `PlanCard` + `lib/editorial/pricing.ts` | CREATE |
| Comparison `132:944`, FAQ `14:179` | `ComparisonTable`, `FrequentlyAsked` | CREATE |
| Old Home (`commercial-home`, `home-hero`, `home-control-center`, `experience-showcase`, `home-story`) | — | REMOVE |
| Old Product (`operative-models`, `product-preview`) | — | REMOVE |
| Old Intelligence UI (`intelligence-interactions`, `intelligence.module.css`) | data in `lib/intelligence.ts` kept | REMOVE |

Pre-existing unreferenced components (about 70 files, e.g. `home-v24`, `home-sections`, `hero-mockup`,
`industry-carousel`, `offerings-catalog`) are REMOVE candidates but were left in place: some are read by
`tests/map-visual.test.mjs`, and removing them is a separate cleanup.

## Missing or low-resolution assets

The desktop MCP server's `get_design_context` call never returned, so assets come from `get_screenshot`, which
renders at 1× and clips content outside the parent frame.

| Asset | Figma node | State |
| --- | --- | --- |
| Hero product images (Home, Product, Intelligence) | `6:11`, `68:541`, `98:631` | 970 px wide (0.76×). Needs 2560 px originals. |
| Carousel and pair visuals | various | 1×. Needs 2× exports. |
| Bring your team | `6:538` | Missing (clipped) |
| Turn decisions into actions | `40:298` | Missing (clipped) |
| Evolve without rebuilding | `68:1452` | Missing (clipped) |
| Create the right workspaces | `68:634` | Missing (outside frame) |
| Catching mistakes before they propagate | `103:6914` | Missing (clipped) |
| Anticipating inventory shortages | `103:7073` | Missing (outside frame) |
| Grow plan watercolor background | `117:952` | Missing; flat tint used |
| Provider wordmarks | `98:1148` | 1× PNG. SVG originals preferred. |

Missing visuals render an explicit "Image coming soon" surface. Replace a file and its entry in
`src/lib/editorial/media.ts`; no component changes are needed.

## Design discrepancies

- Pricing plan instance `117:952` is named "Operations"; its visible title is "Grow". The site shows "Grow".
- Enterprise description is clipped in the design ("For organizations with unique sca… requirements").
  "unique scale requirements" was inferred.
- Pricing capability descriptions and FAQ answers repeat one sentence in the layer names; the rendered text is
  distinct and was used.
- Both deployment notes share a truncated layer name; rendered text used.
- `132:1047` subtitle layer is named "Subtitle"; the rendered subtitle was used.
- Intelligence `132:924` and `98:1576` use the same description sentence. Three sections share the layer name
  "Make every inference count."
- All chart values are illustrative or simulated and are labelled so. None are measured results.
- "UniDataAgent" has no publication record; its card is not linked.
- No mobile frames exist. No standalone Industries or Now compositions exist.
- Industries in Figma shows Logistics, Distribution, Manufacturing and one logistics composition. The existing
  component has Logistics, Manufacturing, Services; it was kept rather than inventing a Distribution example.
- Footer links "Press resources", "Investors" and "Product Hunt" have no destination and were left out. The
  Figma year reads 2027; the site keeps 2026. Footer layout (brand column, dot field) was not restyled.
- Navigation "Sign in" has no product URL in the repository and was left out.
- Stories have no article routes yet; tiles are not linked.

## Responsive decisions without design guidance

- Section padding 96 → 80 (≤1100) → 64 (≤860) → 56 px (≤560).
- Carousels scroll horizontally with snap, bleed to the viewport edge, and keep arrow buttons. On phones a tile
  is 84 vw.
- The 8/4 intelligence pair, managed-platform and Kukulkan layouts stack at ≤860 px.
- Capability grids: 4 → 3 → 2 → 1 columns. Stories: 4 → 2 → 1.
- The comparison table scrolls horizontally inside a focusable region below 720 px.
- On phones the hero product image is cropped to its left half so the navigation and content stay legible.
