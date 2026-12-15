import { useCopy } from "@/i18n/copy";
import styles from "./isometric-stack.module.css";

/** A box in isometric units: x grows down-right, y grows down-left, z grows up. */
export type IsoBox = {
  label: string;
  x: [number, number];
  y: [number, number];
  z: [number, number];
  color: string;
  /** Face that carries the label: the left face runs along x, the right face along y. */
  labelFace?: "left" | "right";
};

const COS = Math.cos(Math.PI / 6);
/** Readable label ink for a #rrggbb face. */
const ink = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.45 ? "#1a1a1a" : "#ffffff";
};
const SIN = 0.5;

/**
 * Isometric layer diagram shared by the managed-platform and Kukulkan figures.
 * The layers are data; the semantic order is announced as a list for assistive
 * technology, and the drawing itself is decorative.
 */
export function IsometricStack({
  boxes,
  unit,
  label,
  stroke,
}: {
  boxes: readonly IsoBox[];
  unit: number;
  label: string;
  stroke: string;
}) {
  const copy = useCopy();
  const project = (x: number, y: number, z: number) => [(x - y) * COS * unit, (x + y) * SIN * unit - z * unit] as const;
  const points = boxes.flatMap((b) =>
    [b.x[0], b.x[1]].flatMap((x) => [b.y[0], b.y[1]].flatMap((y) => [b.z[0], b.z[1]].map((z) => project(x, y, z)))),
  );
  const pad = 2;
  const minX = Math.min(...points.map((p) => p[0])) - pad;
  const maxX = Math.max(...points.map((p) => p[0])) + pad;
  const minY = Math.min(...points.map((p) => p[1])) - pad;
  const maxY = Math.max(...points.map((p) => p[1])) + pad;
  const path = (corners: (readonly [number, number, number])[]) =>
    `M${corners
      .map(([x, y, z]) =>
        project(x, y, z)
          .map((v) => v.toFixed(2))
          .join(","),
      )
      .join("L")}Z`;
  const ordered = [...boxes].sort((a, b) => a.z[0] - b.z[0] || a.x[0] + a.y[0] - (b.x[0] + b.y[0]));

  return (
    <div className={styles.stack}>
      <svg
        className={styles.svg}
        viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
        aria-hidden="true"
        focusable="false"
      >
        {ordered.map((box) => {
          const [x0, x1] = box.x;
          const [y0, y1] = box.y;
          const [z0, z1] = box.z;
          const inset = Math.min(0.28, (z1 - z0) / 3);
          const shade = `color-mix(in srgb, ${box.color} 78%, black)`;
          const face = box.labelFace ?? "left";
          // Text runs along the face: +x on the left face, -y on the right face.
          const [tx, ty] =
            face === "left" ? project(x0 + 0.22, y1, z1 - inset - 0.08) : project(x1, y1 - 0.22, z1 - inset - 0.08);
          const matrix =
            face === "left" ? `matrix(${COS},${SIN},0,1,${tx},${ty})` : `matrix(${COS},${-SIN},0,1,${tx},${ty})`;
          const dash = (a: readonly [number, number, number], b: readonly [number, number, number]) => {
            const [ax, ay] = project(...a);
            const [bx, by] = project(...b);
            return <line x1={ax} y1={ay} x2={bx} y2={by} stroke={stroke} strokeWidth={1} strokeDasharray="6 6" />;
          };
          return (
            <g key={box.label} strokeLinejoin="round">
              <path
                d={path([
                  [x0, y0, z1],
                  [x1, y0, z1],
                  [x1, y1, z1],
                  [x0, y1, z1],
                ])}
                fill={box.color}
                stroke={stroke}
                strokeWidth={1}
              />
              <path
                d={path([
                  [x0, y1, z0],
                  [x1, y1, z0],
                  [x1, y1, z1],
                  [x0, y1, z1],
                ])}
                fill={box.color}
                stroke={stroke}
                strokeWidth={1}
              />
              <path
                d={path([
                  [x1, y0, z0],
                  [x1, y1, z0],
                  [x1, y1, z1],
                  [x1, y0, z1],
                ])}
                fill={shade}
                stroke={stroke}
                strokeWidth={1}
              />
              {dash([x0 + inset, y1, z1 - inset], [x1 - inset, y1, z1 - inset])}
              {dash([x0 + inset, y1 - inset, z1], [x0 + inset, y0 + inset, z1])}
              <text className={styles.label} transform={matrix} fill={ink(box.color)} fontSize={unit * 0.17}>
                {copy(box.label)}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="sr-only" aria-label={copy(label)}>
        {[...boxes]
          .sort((a, b) => b.z[1] - a.z[1])
          .map((box) => (
            <li key={box.label}>{copy(box.label)}</li>
          ))}
      </ol>
    </div>
  );
}

/** Product · 03 / Managed platform (68:745). */
export const managedPlatform: IsoBox[] = [
  { label: "Managed Infrastructure", x: [0, 4], y: [0, 4], z: [0, 1.3], color: "#ffc062" },
  { label: "Superspace Platform", x: [0, 4], y: [0, 4], z: [1.3, 2.3], color: "#1c1c1c" },
  { label: "Security", x: [0.15, 1.15], y: [0.2, 3.6], z: [2.3, 2.95], color: "#7a00ff", labelFace: "right" },
  { label: "Performance", x: [1.45, 2.45], y: [0.2, 3.6], z: [2.3, 2.95], color: "#ff003c", labelFace: "right" },
  { label: "Improvements", x: [2.75, 3.75], y: [0.2, 3.6], z: [2.3, 2.95], color: "#33c400", labelFace: "right" },
];

/** Product · 04 / Architecture and Kukulkan (68:1525). */
export const kukulkanStack: IsoBox[] = [
  { label: "Your business model", x: [0, 4], y: [0, 4], z: [0, 1.5], color: "#e5149a" },
  { label: "Kukulkan", x: [0, 4], y: [0, 4], z: [1.5, 2.05], color: "#1f1f1f" },
  { label: "Capabilities", x: [0, 4], y: [0, 4], z: [2.05, 2.6], color: "#1f1f1f" },
  { label: "Rules and actions", x: [0, 4], y: [0, 4], z: [2.6, 3.15], color: "#1f1f1f" },
  { label: "Automation", x: [0.3, 1.95], y: [0.3, 1.95], z: [3.15, 4.3], color: "#0a8cf0", labelFace: "right" },
  { label: "Intelligence", x: [2.05, 3.7], y: [0.3, 1.95], z: [3.15, 4.3], color: "#d4f053", labelFace: "right" },
  { label: "Workspaces", x: [0.3, 1.95], y: [2.05, 3.7], z: [3.15, 4.3], color: "#96f2c8", labelFace: "right" },
  { label: "Integrations", x: [2.05, 3.7], y: [2.05, 3.7], z: [3.15, 4.3], color: "#ff5414", labelFace: "right" },
];
