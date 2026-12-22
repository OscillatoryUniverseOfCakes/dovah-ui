import "./styles.css";
import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DovahStatTone = "health" | "magicka" | "stamina" | "gold" | "steel";
export type DovahStatSize = "sm" | "md" | "lg";

export interface DovahStatBarProps {
  tone?: DovahStatTone;
  /** Current value (or 0..max). */
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: DovahStatSize;
  orientation?: "horizontal" | "vertical";
  /** Icon node rendered beside the bar (rune, svg, glyph). */
  icon?: ReactNode;
  /** Pulse the bar when fill drops at or below this percent (0 disables). */
  lowAt?: number;
  className?: string;
  style?: CSSProperties;
}

const TONE_LABELS: Record<DovahStatTone, string> = {
  health: "Health",
  magicka: "Magicka",
  stamina: "Stamina",
  gold: "Gold",
  steel: "Stamina",
};

/**
 * The legendary HUD bar: Health, Magicka, Stamina — engraved frame, glowing
 * fill, moving light sheen. Any tone, any orientation.
 *
 *   <DovahStatBar tone="health" value={37} max={100} label="Health" showValue />
 *   <DovahStatBar tone="magicka" value={80} orientation="vertical" size="lg" />
 */
export function DovahStatBar({
  tone = "health",
  value,
  max = 100,
  label,
  showValue = false,
  size = "md",
  orientation = "horizontal",
  icon,
  lowAt = 25,
  className,
  style,
}: DovahStatBarProps) {
  const pct = Math.min(100, Math.max(0, (value / Math.max(1, max)) * 100));
  const low = lowAt > 0 && pct <= lowAt;
  const dim = orientation === "vertical" ? "height" : "width";
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      aria-label={label ?? TONE_LABELS[tone]}
      className={cn(
        "dov-stat",
        `dov-stat--${tone}`,
        `dov-stat--${size}`,
        `dov-stat--${orientation}`,
        low && "dov-stat--low",
        className
      )}
      style={style}
    >
      {icon ? <span className="dov-stat__icon" aria-hidden>{icon}</span> : null}
      <span className="dov-stat__frame">
        <span className="dov-stat__fill" style={{ [dim]: `${pct}%` } as CSSProperties}>
          <span className="dov-stat__sheen" aria-hidden />
          <span className="dov-stat__grooves" aria-hidden />
        </span>
      </span>
      <span className="dov-stat__meta">
        {label ? <span className="dov-stat__label dov-caps">{label}</span> : null}
        {showValue ? (
          <span className="dov-stat__value">
            {Math.round(value)}
            <span className="dov-stat__max"> / {Math.round(max)}</span>
          </span>
        ) : null}
      </span>
    </div>
  );
}