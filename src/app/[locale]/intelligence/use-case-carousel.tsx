"use client";

import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./intelligence.module.css";

export function UseCaseCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      setEdges({
        start: element.scrollLeft <= 1,
        end: element.scrollLeft >= element.scrollWidth - element.clientWidth - 1,
      });
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const element = track.current;
    const first = element?.children[0];
    const second = element?.children[1];
    if (!element || !(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    element.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-labelledby="use-cases-title">
      <ul ref={track} id="intelligence-case-track" className={styles.caseTrack} tabIndex={0} aria-label="Use cases">
        {children}
      </ul>
      <div className={styles.carouselControls}>
        <button
          type="button"
          disabled={edges.start}
          aria-controls="intelligence-case-track"
          aria-label="Previous use case"
          onClick={() => move(-1)}
        >
          <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={edges.end}
          aria-controls="intelligence-case-track"
          aria-label="Next use case"
          onClick={() => move(1)}
        >
          <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
