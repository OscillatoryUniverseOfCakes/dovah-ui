import "./styles.css";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type DovahAlertTone = "gold" | "danger" | "magicka" | "stamina" | "steel";

export interface DovahAlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: DovahAlertTone;
  /** Left glyph mark. Defaults per tone: ✦ ! ☄ ❋ ▸ */
  mark?: string;
  title?: string;
}

/**
 * Banner — a warning scroll pinned to the world.
 *
 *   <DovahAlert tone="danger" title="Trap Sprung">
 *     A dweamer gear caught you. You lost 24 Health.
 *   </DovahAlert>
 */
export function DovahAlert({ className, tone = "gold", mark, title, children, ...props }: DovahAlertProps) {
  const glyph = mark ?? { gold: "✦", danger: "!", magicka: "☄", stamina: "❋", steel: "▸" }[tone];
  return (
    <div className={cn("dov-alert", `dov-alert--${tone}`, className)} role="alert" {...props}>
      <span className="dov-alert__mark dov-rune" aria-hidden>
        {glyph}
      </span>
      <div className="dov-alert__body">
        {title ? <div className="dov-alert__title dov-caps">{title}</div> : null}
        <div className="dov-alert__text">{children}</div>
      </div>
    </div>
  );
}