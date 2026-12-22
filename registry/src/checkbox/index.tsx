"use client";
import "./styles.css";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahCheckbox = forwardRef<
  ElementRef<typeof CheckboxPrimitive.Root>,
  ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root ref={ref} className={cn("dov-check", className)} {...props}>
    <CheckboxPrimitive.Indicator className="dov-check__mark">
      <span aria-hidden>✓</span>
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
DovahCheckbox.displayName = "DovahCheckbox";

/**
 * Flourished quest-mark checkbox.
 *
 *   <DovahCheckbox defaultChecked aria-label="Deliver the letter" />
 */
export function DovahQuestCheck({
  checked,
  defaultChecked,
  onCheckedChange,
  label,
}: {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label: string;
}) {
  return (
    <label className="dov-check__row">
      <DovahCheckbox checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange} />
      <span className="dov-check__row-label">{label}</span>
    </label>
  );
}