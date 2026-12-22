import "./styles.css";
import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahTextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
}

/**
 * Engraved multi-line field — for scrolls, journals and letters.
 */
export const DovahTextarea = forwardRef<HTMLTextAreaElement, DovahTextareaProps>(
  ({ className, mono = false, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn("dov-textarea", mono && "dov-input--mono", className)}
      {...props}
    />
  )
);
DovahTextarea.displayName = "DovahTextarea";