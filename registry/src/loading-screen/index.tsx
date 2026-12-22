"use client";
import "./styles.css";

import { type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { DovahProgress } from "@/components/dovah/progress";

export interface DovahLoadingScreenProps {
  /** Big engraved title under the ring. */
  title?: string;
  /** One-line epigraph under the title. */
  subtitle?: string;
  /** Loading tip shown near the bottom, like the game's loading screens. */
  tip?: string;
  progress?: number;
  className?: string;
  style?: CSSProperties;
}

const RING_RUNES = "······················";

/**
 * Full-screen loading veil: black stone, a slow ring of ticks, an engraved
 * title and a tip from the loading screen.
 *
 *   <DovahLoadingScreen title="Dovah" tip="Don't shoot the ice wraiths." />
 */
export function DovahLoadingScreen({
  title = "Dovah",
  subtitle,
  tip,
  progress,
  className,
  style,
}: DovahLoadingScreenProps) {
  return (
    <div className={cn("dov-loading", className)} style={style} role="status" aria-live="polite">
      <div className="dov-loading__ring" aria-hidden>
        <span className="dov-loading__ring-inner" aria-hidden />
        {RING_RUNES.split("").map((r, i) => (
          <span
            key={i}
            className="dov-loading__rune dov-rune"
            style={{ "--dov-ring-i": i, "--dov-ring-n": RING_RUNES.length } as CSSProperties}
          >
            {r}
          </span>
        ))}
      </div>
      {title ? (
        <h2 className="dov-loading__title dov-display dov-engrave">
          <span className="dov-loading__flourish" aria-hidden>◆</span>
          {title}
          <span className="dov-loading__flourish" aria-hidden>◆</span>
        </h2>
      ) : null}
      {subtitle ? <div className="dov-loading__sub dov-caps">{subtitle}</div> : null}
      {progress !== undefined ? (
        <DovahProgress className="dov-loading__bar" value={progress} tone="gold" />
      ) : null}
      {tip ? <div className="dov-loading__tip">{tip}</div> : null}
    </div>
  );
}