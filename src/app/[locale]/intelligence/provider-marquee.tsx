"use client";

import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useCopy } from "@/i18n/copy";
import { useState } from "react";
import styles from "./intelligence.module.css";

const providers = [
  { image: "openai", name: "ChatGPT", width: 97, height: 24 },
  { image: "claude", name: "Claude", width: 112, height: 24 },
  { image: "gemini", name: "Gemini", width: 106, height: 24 },
  { image: "grok", name: "Grok", width: 74, height: 28 },
  { image: "amazon", name: "Amazon", width: 80, height: 24 },
  { image: "meta", name: "Meta", width: 101, height: 20 },
  { image: "deepseek", name: "DeepSeek", width: 123, height: 26 },
  { image: "qwen", name: "Qwen", width: 98, height: 28 },
  { image: "mistral", name: "Mistral AI", width: 82, height: 28 },
  { image: "minimax", name: "MiniMax", width: 95, height: 29 },
];

export function ProviderMarquee() {
  const copy = useCopy();
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.providerMarquee}>
      <div className={styles.providerViewport}>
        <div className={styles.providerTrack} data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              className={styles.providers}
              aria-hidden={duplicate || undefined}
              aria-label={duplicate ? undefined : copy("Model providers")}
            >
              {providers.map(({ image, name, width, height }) => (
                <li key={image}>
                  <Image
                    src={`/assets/intelligence/${image}.webp`}
                    alt={duplicate ? "" : name}
                    width={width}
                    height={height}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={styles.providerControl}
        aria-label={copy(paused ? "Resume provider logos" : "Pause provider logos")}
        onClick={() => setPaused(!paused)}
      >
        <HugeiconsIcon icon={paused ? PlayIcon : PauseIcon} size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}
