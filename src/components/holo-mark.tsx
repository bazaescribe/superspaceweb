"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./holo-mark.module.css";

/** Outer silhouette of the mark (Figma 33:1968, "Vector 32"); its visible rim is the outline. */
const OUTER =
  "M66.251 25.5312L56.9789 20.2294C56.4448 19.924 55.789 19.9235 55.2544 20.2281L32.8843 32.9748C32.3381 33.2861 32.0023 33.8678 32.006 34.4964L32.0688 45.0971C32.0726 45.7277 32.4173 46.3068 32.9697 46.6108L34.6214 47.5195L32.8783 48.5128C32.3353 48.8222 32 49.3991 32 50.0241V60.6446C32 61.2617 32.3269 61.8326 32.8591 62.1448L42.4306 67.7608C42.9689 68.0767 43.6351 68.0799 44.1764 67.7693L66.2519 55.1046C66.7931 54.7942 67.1265 54.2176 67.1257 53.5937L67.1119 42.4946C67.1111 41.8623 66.7672 41.2803 66.2139 40.9744L64.543 40.051L66.2743 39.0252C66.8029 38.712 67.127 38.1432 67.127 37.5288V27.0411C67.127 26.4171 66.7927 25.8409 66.251 25.5312Z";
/** Dark body drawn over the silhouette ("Subtract"). */
const INNER =
  "M64.8718 27.559V37.9459L60.8245 40.2024L64.8087 42.2135L64.8718 52.81L43.3099 65.1311L34.284 59.9734V49.6581L38.2955 47.3658L34.284 45.0735V34.7582L55.8459 22.4013L64.8718 27.559ZM35.7883 59.1496L43.1982 63.3761L43.3099 54.8158L35.7883 50.4461V59.1496ZM35.7883 44.2139L43.3099 48.512V39.9159L35.7883 35.6178V44.2139Z";

const CX = 49.56;
const CY = 44;
/** Figma's gradient axis, top right to bottom left. */
const AXIS = { x1: 66.6942, y1: 20, x2: 32.7815, y2: 68.2451 };
const AXIS_X = AXIS.x2 - AXIS.x1;
const AXIS_Y = AXIS.y2 - AXIS.y1;

/**
 * The footer mark's rim is holographic foil, like a rare trading card: the
 * colours flow as the pointer moves around the footer, the mark tilts toward
 * the pointer on hover with a glare that follows it, and a tap or click
 * sweeps the whole spectrum across it. It rests on Figma's own gradient and
 * holds still for reduced motion. Decorative, so hidden from assistive tech.
 */
export function HoloMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const foilRef = useRef<SVGLinearGradientElement>(null);
  const glareRef = useRef<SVGRadialGradientElement>(null);
  const glareLayerRef = useRef<SVGPathElement>(null);
  const washRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const foil = foilRef.current;
    const glare = glareRef.current;
    const glareLayer = glareLayerRef.current;
    const wash = washRef.current;
    if (!root || !foil || !glare || !glareLayer || !wash) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const field: HTMLElement = root.closest("footer") ?? document.body;
    // Current and target state; everything eases toward its target.
    const now = { phase: 0, angle: 0, gx: 0.5, gy: 0.3, glow: 0, wash: 0.32, rx: 0, ry: 0 };
    const goal = { ...now };
    let drift = 0;
    let sweep = 0;
    let visible = false;
    let frame = 0;
    let last = 0;

    const render = () => {
      const shift = now.phase + drift + sweep;
      foil.setAttribute(
        "gradientTransform",
        `rotate(${now.angle.toFixed(2)} ${CX} ${CY}) translate(${(AXIS_X * shift).toFixed(2)} ${(AXIS_Y * shift).toFixed(2)})`,
      );
      glare.setAttribute("cx", now.gx.toFixed(3));
      glare.setAttribute("cy", now.gy.toFixed(3));
      glareLayer.style.opacity = now.glow.toFixed(3);
      // The white wash lifts as the card catches the light, so the foil turns vivid.
      wash.setAttribute("fill-opacity", now.wash.toFixed(3));
      root.style.setProperty("--holo-rx", `${now.rx.toFixed(2)}deg`);
      root.style.setProperty("--holo-ry", `${now.ry.toFixed(2)}deg`);
    };

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - (last || time)) / 1000);
      last = time;
      const k = 1 - Math.exp(-dt * 7);
      let moving = false;
      for (const key of Object.keys(now) as (keyof typeof now)[]) {
        const delta = goal[key] - now[key];
        if (Math.abs(delta) > 0.0005) moving = true;
        now[key] += delta * k;
      }
      drift = (drift + dt * 0.06) % 2;
      if (sweep > 0) {
        sweep = Math.max(0, sweep - dt * 2.4);
        moving = true;
      }
      render();
      frame = visible || moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    // Anywhere in the footer: the light source follows the pointer.
    const onFieldMove = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      goal.angle = Math.max(-40, Math.min(40, (Math.atan2(dy, dx) * 180) / Math.PI / 4));
      goal.phase = Math.hypot(dx, dy) / 600;
      wake();
    };
    // On the mark: tilt toward the pointer and show the glare.
    const onMarkMove = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      goal.gx = x;
      goal.gy = y;
      goal.glow = 0.6;
      goal.wash = 0.06;
      goal.ry = (x - 0.5) * 40;
      goal.rx = (0.5 - y) * 40;
      wake();
    };
    const onMarkLeave = () => {
      goal.glow = 0;
      goal.wash = 0.32;
      goal.rx = 0;
      goal.ry = 0;
      wake();
    };
    const onMarkDown = () => {
      sweep = 2;
      goal.glow = 0.6;
      goal.wash = 0.06;
      wake();
    };
    const onMarkUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") onMarkLeave();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    observer.observe(root);
    field.addEventListener("pointermove", onFieldMove, { passive: true });
    root.addEventListener("pointermove", onMarkMove, { passive: true });
    root.addEventListener("pointerleave", onMarkLeave);
    root.addEventListener("pointerdown", onMarkDown);
    root.addEventListener("pointerup", onMarkUp);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      field.removeEventListener("pointermove", onFieldMove);
      root.removeEventListener("pointermove", onMarkMove);
      root.removeEventListener("pointerleave", onMarkLeave);
      root.removeEventListener("pointerdown", onMarkDown);
      root.removeEventListener("pointerup", onMarkUp);
    };
  }, []);

  const foilId = `holo-foil-${id}`;
  const glareId = `holo-glare-${id}`;
  return (
    <div ref={rootRef} className={`${styles.mark} ${className ?? ""}`} aria-hidden="true">
      <svg className={styles.svg} viewBox="31.5 19.5 36.13 49" focusable="false">
        <defs>
          <linearGradient
            ref={foilRef}
            id={foilId}
            gradientUnits="userSpaceOnUse"
            spreadMethod="reflect"
            x1={AXIS.x1}
            y1={AXIS.y1}
            x2={AXIS.x2}
            y2={AXIS.y2}
          >
            <stop stopColor="#80E5B9" />
            <stop offset="0.346154" stopColor="#F7ECCC" />
            <stop offset="0.668269" stopColor="#F4B9F3" />
            <stop offset="1" stopColor="#7AF1F1" />
          </linearGradient>
          <radialGradient ref={glareRef} id={glareId} cx="0.5" cy="0.3" r="0.55">
            <stop stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={OUTER} fill={`url(#${foilId})`} />
        <path ref={washRef} d={OUTER} fill="#fff" fillOpacity={0.32} />
        <path ref={glareLayerRef} className={styles.glare} d={OUTER} fill={`url(#${glareId})`} />
        <path d={INNER} fill="#1B1B1B" />
      </svg>
    </div>
  );
}
