import "./styles.css";
import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Monospace digits — for weights, costs, gold. */
  mono?: boolean;
}

/**
 * Engraved text field.
 *
 *   <DovahInput placeholder="Enter a name…" />
 *   <DovahInput mono defaultValue="1 000" aria-label="Gold" />
 */
export const DovahInput = forwardRef<HTMLInputElement, DovahInputProps>(
  ({ className, mono = false, ...props }, ref) => (
    <input
      ref={ref}
      className={cn("dov-input", mono && "dov-input--mono", className)}
      {...props}
    />
  )
);
DovahInput.displayName = "DovahInput";