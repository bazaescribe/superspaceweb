import { useCopy } from "@/i18n/copy";
import styles from "./managed-stack.module.css";

/** Layers, top to bottom, announced to assistive technology. */
const LAYERS = ["Security", "Performance", "Improvements", "Superspace Platform", "Managed Infrastructure"] as const;

/**
 * Product · Managed platform (Figma 80:6543), drawn with the frame's own
 * vector geometry. Labels stay live text so they translate; the drawing is
 * decorative and the order is a list. Each layer carries `data-group`
 * (updates, platform, infrastructure) so the section's points can pull it out
 * of the column on hover.
 */
export function ManagedStack({ label = "Platform layers" }: { label?: string }) {
  const copy = useCopy();
  return (
    <div className={styles.stack}>
      <svg className={styles.svg} viewBox="-1 -1 530 635" aria-hidden="true" focusable="false">
        <g className={styles.labels}>
          {/* Managed Infrastructure */}
          <g data-group="infrastructure">
            <path
              transform="translate(0 227.38)"
              d="M322.319 405.315L0.5 221.342V118.318L206.549 0.575905L528.5 184.624V287.649L322.319 405.315Z"
              fill="#FFBE5C"
              stroke="#F3F5EF"
            />
            <path
              transform="translate(0.92 346.19)"
              d="M0.247744 0.434307L7.54091 4.59459M321.147 183.487L313.854 179.326M321.147 183.487L328.511 179.282M321.147 183.487V192.072M527.328 65.7444L519.964 69.9495M321.147 286.511V277.926M22.1272 12.9151L36.7136 21.2357M51.2999 29.5563L65.8862 37.8768M80.4726 46.1974L95.0589 54.5179M109.645 62.8385L124.232 71.1591M138.818 79.4796L153.404 87.8002M167.991 96.1207L182.577 104.441M197.163 112.762L211.75 121.082M226.336 129.403L240.922 137.724M255.509 146.044L270.095 154.365M284.681 162.685L299.267 171.006M343.238 170.871L357.965 162.461M372.692 154.051L387.419 145.641M402.147 137.231L416.874 128.821M431.601 120.41L446.328 112M461.055 103.59L475.783 95.18M490.51 86.7698L505.237 78.3597M321.147 209.243V226.413M321.147 243.584V260.755"
              fill="none"
              stroke="#F3F5EF"
            />
            <text transform="matrix(0.8660254 0.5 0 1 88.07 478.32)" x={-89} y={5.82} fill="#000">
              {copy("Managed Infrastructure")}
            </text>
            <path
              transform="translate(322 413.18)"
              d="M0 219.5V117L206 0V101.72L0 219.5Z"
              fill="black"
              fillOpacity={0.24}
            />
          </g>
          {/* Superspace Platform */}
          <g data-group="platform">
            <path
              transform="translate(0 94.74)"
              d="M322.319 405.315L0.5 221.342V118.318L206.549 0.575905L528.5 184.624V287.649L322.319 405.315Z"
              fill="#1C1C1C"
              stroke="#F3F5EF"
            />
            <path
              transform="translate(0.92 213.54)"
              d="M0.247744 0.434307L7.54091 4.59459M321.147 183.487L313.854 179.326M321.147 183.487L328.511 179.282M321.147 183.487V192.072M527.328 65.7444L519.964 69.9495M321.147 286.511V277.926M22.1272 12.9151L36.7136 21.2357M51.2999 29.5563L65.8862 37.8768M80.4726 46.1974L95.0589 54.5179M109.645 62.8385L124.232 71.1591M138.818 79.4796L153.404 87.8002M167.991 96.1207L182.577 104.441M197.163 112.762L211.75 121.082M226.336 129.403L240.922 137.724M255.509 146.044L270.095 154.365M284.681 162.685L299.267 171.006M343.238 170.871L357.965 162.461M372.692 154.051L387.419 145.641M402.147 137.231L416.874 128.821M431.601 120.41L446.328 112M461.055 103.59L475.783 95.18M490.51 86.7698L505.237 78.3597M321.147 209.243V226.413M321.147 243.584V260.755"
              fill="none"
              stroke="#F3F5EF"
            />
            <text transform="matrix(0.8660254 0.5 0 1 79.46 341.69)" x={-79} y={5.82} fill="#fff">
              {copy("Superspace Platform")}
            </text>
            <path
              transform="translate(322 280.18)"
              d="M0 219.5V117L206 0V101.72L0 219.5Z"
              fill="black"
              fillOpacity={0.24}
            />
          </g>
          {/* Security */}
          <g data-group="updates" data-bar="security">
            <path
              transform="translate(-0.5 -0.57)"
              d="M205.36 0.576287L0.5 118.318V177.19L90.6463 228.702L295.506 110.96V52.0885L205.36 0.576287Z"
              fill="#7800F8"
              stroke="#F3F5EF"
            />
            <path
              transform="translate(0 51.32)"
              d="M0.251387 66.4122L7.76358 70.7815M90.3977 118.844L82.8855 114.475M90.3977 118.844L97.7225 114.615M90.3977 118.844V126.088M295.492 0.433013L288.167 4.66197M90.3977 176.795V169.552M22.788 79.5202L37.8124 88.2589M52.8367 96.9975L67.8611 105.736M112.372 106.157L127.022 97.6994M141.671 89.2414L156.321 80.7835M170.97 72.3255L185.62 63.8676M200.27 55.4096L214.919 46.9517M229.569 38.4937L244.218 30.0358M258.868 21.5779L273.518 13.1199M90.3977 140.576V155.064"
              fill="none"
              stroke="#F3F5EF"
            />
            <text transform="matrix(0.8660254 -0.5 0.8660254 0.5 51.12 105.91)" x={-31.32} y={5.82} fill="#fff">
              {copy("Security")}
            </text>
            <path
              transform="translate(90 53.68)"
              d="M0 175V116.5L204 0V57.2205L0 175Z"
              fill="black"
              fillOpacity={0.24}
            />
          </g>
          {/* Performance */}
          <g data-group="updates" data-bar="performance">
            <path
              transform="translate(115.4 65.66)"
              d="M205.36 0.576287L0.5 118.318V177.19L90.6463 228.702L295.506 110.96V52.0885L205.36 0.576287Z"
              fill="#F80036"
              stroke="#F3F5EF"
            />
            <path
              transform="translate(115.9 117.87)"
              d="M0.251387 66.0932L7.76358 70.4625M90.3977 118.525L82.8855 114.156M90.3977 118.525L97.7028 114.308M90.3977 118.525V125.769M294.939 0.433013L287.634 4.6506M90.3977 176.476V169.233M22.788 79.2012L37.8124 87.9399M52.8367 96.6785L67.8611 105.417M112.313 105.872L126.923 97.4373M141.533 89.0022L156.143 80.567M170.753 72.1319L185.364 63.6967M199.974 55.2615L214.584 46.8264M229.194 38.3912L243.804 29.9561M258.414 21.5209L273.024 13.0858M90.3977 140.257V154.745"
              fill="none"
              stroke="#F3F5EF"
            />
            <text transform="matrix(0.8660254 -0.5 0.8660254 0.5 233.01 135.79)" x={-104.4} y={5.41} fill="#f3f5ef">
              {copy("Performance")}
            </text>
            <path
              transform="translate(206 119.68)"
              d="M0 175V116.5L204 0V57.2205L0 175Z"
              fill="black"
              fillOpacity={0.24}
            />
          </g>
          {/* Improvements */}
          <g data-group="updates" data-bar="improvements">
            <path
              transform="translate(231.31 131.89)"
              d="M205.36 0.576287L0.5 118.318V177.19L90.6463 228.702L295.506 110.96V52.0885L205.36 0.576287Z"
              fill="#34C400"
              stroke="#F3F5EF"
            />
            <path
              transform="translate(231.81 184.02)"
              d="M0.251387 66.1704L7.76358 70.5397M90.3977 118.602L82.8855 114.233M90.3977 118.602L97.7076 114.382M90.3977 118.602V125.846M295.073 0.433013L287.763 4.65335M90.3977 176.554V169.31M22.788 79.2784L37.8124 88.0171M52.8367 96.7557L67.8611 105.494M112.327 105.941L126.947 97.5008M141.567 89.0601L156.186 80.6194M170.806 72.1787L185.426 63.7381M200.045 55.2974L214.665 46.8567M229.285 38.416L243.904 29.9754M258.524 21.5347L273.144 13.094M90.3977 140.334V154.822"
              fill="none"
              stroke="#F3F5EF"
            />
            <text transform="matrix(0.8660254 -0.5 0.8660254 0.5 349.43 201.06)" x={-107.22} y={5.41} fill="#f3f5ef">
              {copy("Improvements")}
            </text>
            <path
              transform="translate(322 185.68)"
              d="M0 175V116.5L204 0V57.2205L0 175Z"
              fill="black"
              fillOpacity={0.24}
            />
          </g>
        </g>
      </svg>
      <ol className="sr-only" aria-label={copy(label)}>
        {LAYERS.map((layer) => (
          <li key={layer}>{copy(layer)}</li>
        ))}
      </ol>
    </div>
  );
}
