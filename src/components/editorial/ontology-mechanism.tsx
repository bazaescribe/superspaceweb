"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCopy } from "@/i18n/copy";
import { ontologyMechanism } from "@/lib/editorial/platform";
import styles from "./platform.module.css";

const sources = [25, 32, 40, 20, 19] as const;
const outputs = ["Workspaces", "Automation", "Intelligence", "Integrations"] as const;

export function OntologyMechanism({ diagram }: { diagram: ReactNode }) {
  const copy = useCopy();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>(ontologyMechanism[0].id);

  useEffect(() => {
    const sections = track.current?.querySelectorAll<HTMLElement>("[data-layer]");
    if (!sections?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.45);
        if (visible) setActive((visible.target as HTMLElement).dataset.layer ?? ontologyMechanism[0].id);
      },
      { threshold: 0.45 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.mechanism} ref={track}>
      <div>
        {ontologyMechanism.map(({ id, title, text, ...item }) => (
          <article id={id} key={id} data-layer={id} data-active={active === id} className={styles.mechanismCopy}>
            <h3>{copy(title)}</h3>
            <p>{copy(text)}</p>
            {id === "foundation" && (
              <div className={styles.sources} aria-hidden="true">
                {sources.map((width, index) => (
                  <Image
                    key={index}
                    src={`/assets/editorial/platform/source-${index + 1}.webp`}
                    alt=""
                    width={width}
                    height={20}
                  />
                ))}
              </div>
            )}
            {id === "interaction" && (
              <div className={styles.outputs} aria-hidden="true">
                {outputs.map((output, index) => (
                  <Image
                    key={output}
                    src={`/assets/editorial/platform/output-${index + 1}.svg`}
                    alt=""
                    width={24}
                    height={24}
                  />
                ))}
              </div>
            )}
            {"note" in item && <p className={styles.note}>{copy(item.note)}</p>}
          </article>
        ))}
      </div>
      <div className={styles.mechanismDiagram}>{diagram}</div>
    </div>
  );
}
