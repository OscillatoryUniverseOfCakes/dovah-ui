import "./styles.css";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahKbdProps extends HTMLAttributes<HTMLElement> {
  /** "enter" | "tab" | "esc" | "shift" free-form label rendered as-is */
  children?: string;
}

/**
 * Key-hint chip — the Skyrim footer language: [ENTER] Toggle Active.
 *
 *   <DovahKbd>Enter</DovahKbd>
 *   <DovahKbd className="dov-kbd--wide">Space</DovahKbd>
 */
export function DovahKbd({ className, children, ...props }: DovahKbdProps) {
  return (
    <kbd className={cn("dov-kbd", className)} {...props}>
      {children}
    </kbd>
  );
}