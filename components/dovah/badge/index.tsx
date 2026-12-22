import "./styles.css";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type DovahBadgeTone =
  | "gold"
  | "steel"
  | "health"
  | "magicka"
  | "stamina"
  | "muted"
  | "outline";

export interface DovahBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: DovahBadgeTone;
}

/**
 * Caps-lock status chip with chamfered corners.
 *
 *   <DovahBadge tone="gold">Quest Updated</DovahBadge>
 *   <DovahBadge tone="health">Crippling Poison</DovahBadge>
 */
export function DovahBadge({ className, tone = "gold", ...props }: DovahBadgeProps) {
  return (
    <span
      className={cn("dov-badge", `dov-badge--${tone}`, className)}
      {...props}
    />
  );
}