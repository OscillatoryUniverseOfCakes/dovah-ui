import "./styles.css";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahProgressProps extends HTMLAttributes<HTMLDivElement> {
  value?: number; // 0..100
  tone?: "default" | "health" | "magicka" | "stamina" | "gold";
  showValue?: boolean;
  indeterminate?: boolean;
}

/**
 * Engraved progress track in any tone.
 *
 *   <DovahProgress value={62} tone="magicka" showValue />
 */
export const DovahProgress = forwardRef<HTMLDivElement, DovahProgressProps>(
  ({ className, value = 0, tone = "default", showValue = false, indeterminate = false, ...props }, ref) => (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : Math.round(value)}
      className={cn("dov-progress", `dov-progress--${tone}`, className)}
      {...props}
    >
      <div
        className={cn(
          "dov-progress__fill",
          indeterminate && "dov-progress__fill--indeterminate"
        )}
        style={indeterminate ? undefined : { width: `${Math.min(100, Math.max(0, value))}%` }}
      >
        <span className="dov-progress__sheen" aria-hidden />
      </div>
      {showValue && !indeterminate ? (
        <span className="dov-progress__value">{Math.round(value)}</span>
      ) : null}
    </div>
  )
);
DovahProgress.displayName = "DovahProgress";