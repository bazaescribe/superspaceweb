"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { useCopy } from "@/i18n/copy";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import styles from "./editorial.module.css";

/**
 * Horizontal editorial track with previous/next controls. Native scrolling and
 * scroll snapping keep touch, trackpad and keyboard behavior; the buttons move
 * by one tile. Tile geometry comes from the Figma frames (e.g. 600 × 400).
 */
export function EditorialCarousel({
  label,
  tileWidth,
  tileHeight,
  children,
  trailing,
}: {
  label: string;
  tileWidth: number;
  tileHeight: number;
  children: ReactNode;
  /** Right-aligned control row content, such as "Explore the platform". */
  trailing?: ReactNode;
}) {
  const copy = useCopy();
  const track = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const element = track.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    setEdges({ start: element.scrollLeft <= 1, end: element.scrollLeft >= max - 1 });
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [update]);

  const move = (direction: 1 | -1) => {
    const element = track.current;
    const tile = element?.firstElementChild as HTMLElement | null;
    if (!element || !tile) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (tile.offsetWidth + gap), behavior: reduceMotion ? "auto" : "smooth" });
  };

  const style = {
    "--tile-width": `${tileWidth}px`,
    "--tile-max": `${tileWidth}px`,
    "--tile-ratio": `${tileWidth} / ${tileHeight}`,
  } as CSSProperties;

  return (
    <div className={styles.carousel}>
      <div
        ref={track}
        className={styles.track}
        style={style}
        role="region"
        aria-roledescription={copy("carousel")}
        aria-label={copy(label)}
        tabIndex={0}
      >
        {children}
      </div>
      <div className={styles.controls}>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label={copy("Previous")}
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label={copy("Next")}
          >
            <HugeiconsIcon icon={ArrowRight02Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        {trailing}
      </div>
    </div>
  );
}
