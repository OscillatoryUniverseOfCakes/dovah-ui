import "./styles.css";
import { forwardRef, type LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Decorative glyph before the text, e.g. "✧" */
  mark?: string;
}

/**
 * Condensed caps label.
 *
 *   <DovahLabel mark="✦">Player Name</DovahLabel>
 */
export const DovahLabel = forwardRef<HTMLLabelElement, DovahLabelProps>(
  ({ className, mark, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("dov-label dov-caps dov-engrave", className)}
      {...props}
    >
      {mark ? <span className="dov-label__mark" aria-hidden>{mark}</span> : null}
      {children}
    </label>
  )
);
DovahLabel.displayName = "DovahLabel";