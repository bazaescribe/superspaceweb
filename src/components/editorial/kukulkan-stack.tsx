import { useCopy } from "@/i18n/copy";
import styles from "./kukulkan-stack.module.css";

/** Layers, top to bottom, announced to assistive technology. */
const LAYERS = [
  "Automation",
  "Workspaces",
  "Intelligence",
  "Integrations",
  "Rules and actions",
  "Capabilities",
  "Kukulkan",
  "Your business model",
] as const;

/** Longest label that fits a cube's top face on one 12px line. */
const CUBE_LINE = 13;

/**
 * Label on a cube's top face. Translations longer than the face wrap onto a
 * second line at a word break, as the Figma text box does, or shrink if they
 * are a single word.
 */
function CubeLabel({ transform, x, y, text }: { transform: string; x: number; y: number; text: string }) {
  if (text.length <= CUBE_LINE) {
    return (
      <text transform={transform} x={x} y={y} fontSize={12} fill="#000">
        {text}
      </text>
    );
  }
  const space = text.lastIndexOf(" ", Math.ceil(text.length / 2) + 2);
  if (space <= 0) {
    return (
      <text transform={transform} x={x} y={y} fontSize={(12 * CUBE_LINE) / text.length} fill="#000">
        {text}
      </text>
    );
  }
  return (
    <text transform={transform} x={x} y={y - 12} fontSize={12} fill="#000">
      <tspan x={x}>{text.slice(0, space)}</tspan>
      <tspan x={x} dy={13}>
        {text.slice(space + 1)}
      </tspan>
    </text>
  );
}

/**
 * Product · Kukulkan architecture (Figma 69:6173), drawn with the frame's own
 * vector geometry so it matches the design one to one. Labels stay live text
 * so they translate; the drawing is decorative and the order is a list.
 * Each layer carries `data-group` (interaction, engine, foundation) so the
 * section's annotations can pull it out of the column on hover.
 */
export function KukulkanStack({ label = "Kukulkan architecture layers" }: { label?: string }) {
  const copy = useCopy();
  return (
    <div className={styles.stack}>
      <svg className={styles.svg} viewBox="-1 26 404 668" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient
            id="kukulkan-shadow"
            x1="341.844"
            y1="31.5874"
            x2="159.648"
            y2="299.238"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopOpacity={0.32} />
            <stop offset="1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <g className={styles.labels}>
          <path
            transform="translate(390.8 550.98) rotate(-176.64) translate(-182.1 -149.14)"
            d="M162.996 298.285L347.405 269.171C351.147 268.581 353.949 265.426 354.096 261.641L364.206 0L0 209.846L162.996 298.285Z"
            fill="url(#kukulkan-shadow)"
          />
          {/* Foundation */}
          <g data-group="foundation">
            <path
              transform="translate(-0.81 361.91)"
              d="M201.243 330.368L0.5 215.658V115.286L201.243 0.575876L401.986 115.286V215.658L201.243 330.368Z"
              fill="#FF24A4"
              stroke="#000"
            />
            <path
              transform="translate(0.56 477.65)"
              d="M0.24744 0.434956L6.49265 3.99165M200.094 114.249L193.849 110.692M200.094 114.249L206.367 110.692M200.094 114.249V120.522M400.837 0.434956L394.564 3.99164M200.094 214.621V208.347M18.9831 11.105L31.4735 18.2184M43.9639 25.3318L56.4544 32.4452M68.9448 39.5585L81.4352 46.6719M93.9256 53.7853L106.416 60.8987M118.906 68.0121L131.397 75.1254M143.887 82.2388L156.378 89.3522M168.868 96.4656L181.359 103.579M218.914 103.579L231.46 96.4656M244.007 89.3522L256.553 82.2388M269.1 75.1254L281.646 68.0121M294.193 60.8987L306.739 53.7853M319.285 46.6719L331.832 39.5585M344.378 32.4452L356.925 25.3318M369.471 18.2184L382.018 11.105M200.094 133.069V145.615M200.094 158.162V170.708M200.094 183.254V195.801"
              fill="none"
              stroke="#000"
            />
            <text transform="matrix(0.8660254 0.5 0 1 88.41 605.32)" x={-87.99} y={4.83} fontSize={16} fill="#000">
              {copy("Your business model")}
            </text>
            <path
              transform="translate(200.66 477.07)"
              d="M200.743 100.181L0 214.837V114.199L200.743 0V100.181Z"
              fill="black"
              opacity={0.16}
            />
          </g>
          {/* Kukulkan */}
          <g data-group="engine" data-slab="kukulkan">
            <path
              transform="translate(-0.81 274.6)"
              d="M201.243 287.352L0.5 172.641V115.286L201.243 0.575876L401.986 115.286V172.641L201.243 287.352Z"
              fill="#262626"
              stroke="#000"
            />
            <path
              transform="translate(-0.33 389.45)"
              d="M0.248069 0.434122L6.52129 4.01882M200.991 115.144L194.718 111.56M200.991 115.144L207.264 111.56M200.991 115.144V122.314M401.734 0.434122L395.461 4.01884M200.991 172.5V165.33M19.0677 11.1882L31.6142 18.3576M44.1606 25.527L56.707 32.6964M69.2535 39.8658L81.7999 47.0352M94.3463 54.2046L106.893 61.374M119.439 68.5433L131.986 75.7127M144.532 82.8821L157.078 90.0515M169.625 97.2209L182.171 104.39M219.811 104.39L232.357 97.2209M244.904 90.0515L257.45 82.8821M269.996 75.7127L282.543 68.5433M295.089 61.374L307.636 54.2046M320.182 47.0352L332.729 39.8658M345.275 32.6964L357.821 25.527M370.368 18.3576L382.914 11.1882M200.991 136.653V150.991"
              fill="none"
              stroke="#000"
            />
            <text transform="matrix(0.8660254 0.5 0 1 72.58 469.65)" x={-69.71} y={4.83} fontSize={16} fill="#fff">
              {copy("Kukulkan")}
            </text>
            <path
              transform="translate(200.66 389.79)"
              d="M200.743 57.5185L0 172.175V114.961L200.743 0V57.5185Z"
              fill="black"
              opacity={0.32}
            />
          </g>
          {/* Capabilities */}
          <g data-group="engine" data-slab="capabilities">
            <path
              transform="translate(-0.81 196.1)"
              d="M201.243 287.352L0.5 172.641V115.286L201.243 0.575876L401.986 115.286V172.641L201.243 287.352Z"
              fill="#262626"
              stroke="#000"
            />
            <path
              transform="translate(-0.33 310.95)"
              d="M0.248069 0.434122L6.52129 4.01882M200.991 115.144L194.718 111.56M200.991 115.144L207.264 111.56M200.991 115.144V122.314M401.734 0.434122L395.461 4.01884M200.991 172.5V165.33M19.0677 11.1882L31.6142 18.3576M44.1606 25.527L56.707 32.6964M69.2535 39.8658L81.7999 47.0352M94.3463 54.2046L106.893 61.374M119.439 68.5433L131.986 75.7127M144.532 82.8821L157.078 90.0515M169.625 97.2209L182.171 104.39M219.811 104.39L232.357 97.2209M244.904 90.0515L257.45 82.8821M269.996 75.7127L282.543 68.5433M295.089 61.374L307.636 54.2046M320.182 47.0352L332.729 39.8658M345.275 32.6964L357.821 25.527M370.368 18.3576L382.914 11.1882M200.991 136.653V150.991"
              fill="none"
              stroke="#000"
            />
            <text transform="matrix(0.8660254 0.5 0 1 55.09 377.28)" x={-49.52} y={4.83} fontSize={16} fill="#fff">
              {copy("Capabilities")}
            </text>
            <path
              transform="translate(200.66 310.94)"
              d="M200.743 57.5185L0 172.175V114.961L200.743 0V57.5185Z"
              fill="black"
              opacity={0.32}
            />
          </g>
          {/* Rules and actions */}
          <g data-group="engine" data-slab="rules">
            <path
              transform="translate(-0.81 117.6)"
              d="M201.243 287.352L0.5 172.641V115.286L201.243 0.575876L401.986 115.286V172.641L201.243 287.352Z"
              fill="#262626"
              stroke="#000"
            />
            <path
              transform="translate(-0.33 232.45)"
              d="M0.248069 0.434122L6.52129 4.01882M200.991 115.144L194.718 111.56M200.991 115.144L207.264 111.56M200.991 115.144V122.314M401.734 0.434122L395.461 4.01884M200.991 172.5V165.33M19.0677 11.1882L31.6142 18.3576M44.1606 25.527L56.707 32.6964M69.2535 39.8658L81.7999 47.0352M94.3463 54.2046L106.893 61.374M119.439 68.5433L131.986 75.7127M144.532 82.8821L157.078 90.0515M169.625 97.2209L182.171 104.39M219.811 104.39L232.357 97.2209M244.904 90.0515L257.45 82.8821M269.996 75.7127L282.543 68.5433M295.089 61.374L307.636 54.2046M320.182 47.0352L332.729 39.8658M345.275 32.6964L357.821 25.527M370.368 18.3576L382.914 11.1882M200.991 136.653V150.991"
              fill="none"
              stroke="#000"
            />
            <text transform="matrix(0.8660254 0.5 0 1 76.87 311.35)" x={-74.66} y={4.83} fontSize={16} fill="#fff">
              {copy("Rules and actions")}
            </text>
            <path
              transform="translate(200.66 232.47)"
              d="M200.743 57.5185L0 172.175V114.961L200.743 0V57.5185Z"
              fill="black"
              opacity={0.32}
            />
          </g>
          {/* Automation */}
          <g data-group="interaction" data-cube="automation">
            <path
              transform="translate(112.1 26.52)"
              d="M88.3251 0.575876L0.5 50.7616V108.117L88.3251 158.302L176.15 108.117V50.7616L88.3251 0.575876Z"
              fill="#0D99FF"
              stroke="#000"
            />
            <path
              transform="translate(200.66 77.56)"
              d="M86.8491 57.5185L0 106.418V50.662L86.8491 0V57.5185Z"
              fill="black"
              opacity={0.16}
            />
            <path
              transform="translate(112.34 76.85)"
              d="M0.251387 0.432209L5.74045 3.62483M88.0764 51.5141L82.5874 48.3215M88.0764 51.5141L93.5655 48.3215M88.0764 51.5141V58.5715M175.901 0.432209L170.412 3.62483M88.0764 107.973V100.916M16.7186 10.0101L27.6967 16.3953M38.6748 22.7805L49.653 29.1658M60.6311 35.551L71.6092 41.9363M104.544 41.9363L115.522 35.551M126.5 29.1658L137.478 22.7805M148.456 16.3953L159.434 10.0101M88.0764 72.6862V86.801"
              fill="none"
              stroke="#000"
            />
            <CubeLabel
              transform="matrix(0.8660254 -0.5 0.8660254 0.5 222.31 99.13)"
              x={-33.14}
              y={4.39}
              text={copy("Automation")}
            />
          </g>
          {/* Workspaces */}
          <g data-group="interaction" data-cube="workspaces">
            <path
              transform="translate(-0.82 91.04)"
              d="M88.3251 0.575876L0.5 50.7616V108.117L88.3251 158.302L176.15 108.117V50.7616L88.3251 0.575876Z"
              fill="#98FECB"
              stroke="#000"
            />
            <path
              transform="translate(87.9 143.08)"
              d="M86.8491 57.5185L0 106.276V49.5192L86.8491 0V57.5185Z"
              fill="black"
              opacity={0.16}
            />
            <path
              transform="translate(-0.58 141.38)"
              d="M0.251387 0.432209L5.74045 3.62483M88.0764 51.5141L82.5874 48.3215M88.0764 51.5141L93.5655 48.3215M88.0764 51.5141V58.5715M175.901 0.432209L170.412 3.62483M88.0764 107.973V100.916M16.7186 10.0101L27.6967 16.3953M38.6748 22.7805L49.653 29.1658M60.6311 35.551L71.6092 41.9363M104.544 41.9363L115.522 35.551M126.5 29.1658L137.478 22.7805M148.456 16.3953L159.434 10.0101M88.0764 72.6862V86.801"
              fill="none"
              stroke="#000"
            />
            <CubeLabel
              transform="matrix(0.8660254 -0.5 0.8660254 0.5 113.02 158.56)"
              x={-37.52}
              y={4.39}
              text={copy("Workspaces")}
            />
          </g>
          {/* Intelligence */}
          <g data-group="interaction" data-cube="intelligence">
            <path
              transform="translate(225.01 91.04)"
              d="M88.3251 0.575876L0.5 50.7616V108.117L88.3251 158.302L176.15 108.117V50.7616L88.3251 0.575876Z"
              fill="#D4FC64"
              stroke="#000"
            />
            <path
              transform="translate(225.25 141.38)"
              d="M0.251387 0.432209L5.74045 3.62483M88.0764 51.5141L82.5874 48.3215M88.0764 51.5141L93.5655 48.3215M88.0764 51.5141V58.5715M175.901 0.432209L170.412 3.62483M88.0764 107.973V100.916M16.7186 10.0101L27.6967 16.3953M38.6748 22.7805L49.653 29.1658M60.6311 35.551L71.6092 41.9363M104.544 41.9363L115.522 35.551M126.5 29.1658L137.478 22.7805M148.456 16.3953L159.434 10.0101M88.0764 72.6862V86.801"
              fill="none"
              stroke="#000"
            />
            <path
              transform="translate(313.41 142.32)"
              d="M86.8491 57.5185L0 106.418V50.662L86.8491 0V57.5185Z"
              fill="black"
              opacity={0.16}
            />
            <CubeLabel
              transform="matrix(0.8660254 -0.5 0.8660254 0.5 335.22 163.65)"
              x={-33.14}
              y={4.39}
              text={copy("Intelligence")}
            />
          </g>
          {/* Integrations */}
          <g data-group="interaction" data-cube="integrations">
            <path
              transform="translate(112.1 155.57)"
              d="M88.3251 0.575876L0.5 50.7616V108.117L88.3251 158.302L176.15 108.117V50.7616L88.3251 0.575876Z"
              fill="#FF5410"
              stroke="#000"
            />
            <path
              transform="translate(112.34 205.9)"
              d="M0.251387 0.432209L5.74045 3.62483M88.0764 51.5141L82.5874 48.3215M88.0764 51.5141L93.5655 48.3215M88.0764 51.5141V58.5715M175.901 0.432209L170.412 3.62483M88.0764 107.973V100.916M16.7186 10.0101L27.6967 16.3953M38.6748 22.7805L49.653 29.1658M60.6311 35.551L71.6092 41.9363M104.544 41.9363L115.522 35.551M126.5 29.1658L137.478 22.7805M148.456 16.3953L159.434 10.0101M88.0764 72.6862V86.801"
              fill="none"
              stroke="#000"
            />
            <path
              transform="translate(200.66 207.07)"
              d="M86.8491 57.5185L0 106.418V50.2811L86.8491 0V57.5185Z"
              fill="black"
              opacity={0.16}
            />
            <CubeLabel
              transform="matrix(0.8660254 -0.5 0.8660254 0.5 223.63 227.42)"
              x={-34.66}
              y={4.39}
              text={copy("Integrations")}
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
