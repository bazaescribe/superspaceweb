"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useCopy } from "@/i18n/copy";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { platformPillars } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import styles from "./home-refresh.module.css";

type Pillar = (typeof platformPillars)[number];

function FoundationVisual({ pillar }: { pillar: Pillar }) {
  return (
    <div
      className={styles.foundationVisual}
      data-pillar={pillar.id}
      style={{ "--preview-ratio": pillar.width / pillar.height } as CSSProperties}
    >
      <Image
        src={`/assets/editorial/home-refresh/${pillar.preview}`}
        width={pillar.width}
        height={pillar.height}
        alt=""
        unoptimized={pillar.preview.endsWith(".png")}
        sizes="(max-width: 767px) 340px, 480px"
      />
    </div>
  );
}

function ExplorePillar({ href }: { href: string }) {
  const copy = useCopy();
  return (
    <Link className={styles.explore} href={href}>
      {copy("Explore")}
      <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} aria-hidden="true" />
    </Link>
  );
}

function stickyCenter(accordion: HTMLDivElement) {
  return Number.parseFloat(getComputedStyle(accordion).top) + accordion.clientHeight / 2;
}

export function HomeFoundation({ children }: { children: React.ReactNode }) {
  const copy = useCopy();
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const steps = useRef<HTMLDivElement>(null);
  const accordion = useRef<HTMLDivElement>(null);
  const panelHasFocus = useRef(false);

  useEffect(() => {
    const track = steps.current;
    const panel = accordion.current;
    if (!track || !panel) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (track.offsetHeight === 0 || panelHasFocus.current) return;

      const first = track.firstElementChild?.getBoundingClientRect();
      if (!first?.height) return;

      const line = stickyCenter(panel);
      const index = Math.floor((line - first.top) / first.height);
      setActive(Math.max(0, Math.min(platformPillars.length - 1, index)));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    const resize = new ResizeObserver(schedule);
    resize.observe(track);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function select(index: number) {
    const step = steps.current?.children[index];
    const panel = accordion.current;
    if (!step || !panel) return;
    const { top, height } = step.getBoundingClientRect();
    window.scrollTo({
      top: window.scrollY + top + height / 2 - stickyCenter(panel),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <>
      <div className={styles.foundationDesktop}>
        <div className={styles.foundationCopy}>
          <div className={styles.foundationIntro}>{children}</div>
          <div className={styles.foundationSequence}>
            <div className={styles.foundationSteps} ref={steps} aria-hidden="true">
              {platformPillars.map(({ id }) => (
                <div key={id} />
              ))}
            </div>
            <div className={styles.accordion} ref={accordion}>
              {platformPillars.map((pillar, index) => {
                const selected = active === index;
                return (
                  <div key={pillar.id} data-active={selected} className={styles.pillar}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={selected}
                        aria-controls={`foundation-${pillar.id}`}
                        onClick={() => select(index)}
                      >
                        {copy(pillar.label)}.
                      </button>
                    </h3>
                    <div
                      className={styles.pillarDetails}
                      id={`foundation-${pillar.id}`}
                      inert={!selected}
                      aria-hidden={!selected}
                      onFocus={() => {
                        panelHasFocus.current = true;
                      }}
                      onBlur={() => {
                        panelHasFocus.current = false;
                      }}
                    >
                      <div>
                        <p>{copy(pillar.text)}</p>
                        <ExplorePillar href={pillar.href} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.foundationSticky}>
          {platformPillars.map((pillar, index) => (
            <div key={pillar.id} className={styles.foundationLayer} data-active={active === index}>
              <FoundationVisual pillar={pillar} />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.foundationMobile}>
        {children}
        {platformPillars.map((pillar) => (
          <article key={pillar.id}>
            <FoundationVisual pillar={pillar} />
            <h3>{copy(pillar.label)}</h3>
            <p>{copy(pillar.text)}</p>
            <ExplorePillar href={pillar.href} />
          </article>
        ))}
      </div>
    </>
  );
}
