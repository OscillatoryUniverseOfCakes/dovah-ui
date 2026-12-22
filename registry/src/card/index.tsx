import "./styles.css";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Double hairline frame: "filigree" | none (default) */
  variant?: "default" | "filigree" | "inset";
}

/**
 * Stone panel with ornamental corners.
 *
 *   <DovahCard>
 *     <DovahCardHeader>
 *       <DovahCardTitle>College of Winterhold</DovahCardTitle>
 *       <DovahCardDescription>Inscription of the College</DovahCardDescription>
 *     </DovahCardHeader>
 *     <DovahCardContent>…</DovahCardContent>
 *     <DovahCardFooter><DovahButton>Enter</DovahButton></DovahCardFooter>
 *   </DovahCard>
 */
export function DovahCard({ className, variant = "default", ...props }: DovahCardProps) {
  return (
    <div
      className={cn(
        "dov-card dov-panel dov-corners",
        variant === "filigree" && "dov-filigree",
        variant === "inset" && "dov-card--inset",
        className
      )}
      {...props}
    />
  );
}

export function DovahCardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("dov-card__header", className)} {...props} />;
}

export function DovahCardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("dov-card__title dov-display dov-engrave", className)} {...props} />;
}

export function DovahCardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("dov-card__desc", className)} {...props} />;
}

export function DovahCardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("dov-card__content", className)} {...props} />;
}

export function DovahCardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("dov-card__footer", className)} {...props} />;
}