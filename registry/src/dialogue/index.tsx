"use client";
import "./styles.css";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DovahKbd } from "@/components/dovah/kbd";

export interface DovahDialogueProps {
  /** Speaker name — shown as a gilded caption. */
  name: string;
  /** All remaining lines; the first is shown, clicking advances. */
  lines: string[];
  /** Fades the box out when all lines are consumed. */
  dismissOnEnd?: boolean;
  /** Bottom-right hint. Defaults to a Continue key hint. */
  hint?: ReactNode;
  className?: string;
}

/**
 * The dialogue box: a speaker's name, the current line, advance on click.
 *
 *   <DovahDialogue
 *     name="Esbern"
 *     lines={[
 *       "You're the one from the legends.",
 *       "The Dragonborn."
 *     ]}
 *   />
 */
export function DovahDialogue({
  name,
  lines,
  dismissOnEnd = true,
  hint,
  className,
}: DovahDialogueProps) {
  const [index, setIndex] = useState(0);
  const ended = index >= lines.length;
  if ((dismissOnEnd && ended) || lines.length === 0) {
    return null;
  }
  const line = lines[index];
  return (
    <div
      className={cn("dov-dialogue dov-panel dov-corners", className)}
      onClick={() => setIndex((i) => Math.min(i + 1, lines.length))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIndex((i) => Math.min(i + 1, lines.length));
        }
      }}
    >
      <div className="dov-dialogue__body">
        <div className="dov-dialogue__name dov-caps dov-engrave">{name}</div>
        <p className="dov-dialogue__line" key={index}>{line}</p>
      </div>
      <div className="dov-dialogue__hint">
        {hint ?? (
          <>
            <DovahKbd>E</DovahKbd>
            <span className="dov-dialogue__hint-text dov-caps">Continue</span>
          </>
        )}
      </div>
    </div>
  );
}