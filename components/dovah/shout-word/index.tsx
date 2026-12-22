import "./styles.css";
import { type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type DovahShoutTone = "frost" | "fire" | "shock" | "gold" | "void";

export interface DovahShoutWordProps {
  /** The word itself, e.g. "FUS". */
  word: string;
  /** Optional line under the word (the shout's meaning). */
  meaning?: string;
  tone?: DovahShoutTone;
  size?: "sm" | "md" | "lg";
  className?: string;
  style?: CSSProperties;
}

/**
 * A Thu'um word: engraved display lettering with a soft white shadow.
 *
 *   <DovahShoutWord word="Fus" meaning="Force" tone="frost" />
 */
export function DovahShoutWord({
  word,
  meaning,
  tone = "gold",
  size = "md",
  className,
  style,
}: DovahShoutWordProps) {
  return (
    <div className={cn("dov-shout", `dov-shout--${tone}`, `dov-shout--${size}`, className)} style={style}>
      <div className="dov-shout__word dov-display dov-engrave">{word}</div>
      {meaning ? <div className="dov-shout__meaning dov-caps">{meaning}</div> : null}
    </div>
  );
}