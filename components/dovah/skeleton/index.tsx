import "./styles.css";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** "line" (text row) | "text" (short line) | "panel" (card block) */
  variant?: "line" | "text" | "panel";
}

/**
 * Stone-shimmer placeholder.
 *
 *   <DovahSkeleton variant="line" style={{ width: 220 }} />
 *   <DovahSkeleton variant="panel" style={{ height: 120 }} />
 */
export function DovahSkeleton({ className, variant = "line", ...props }: DovahSkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn("dov-skeleton", `dov-skeleton--${variant}`, className)}
      {...props}
    />
  );
}