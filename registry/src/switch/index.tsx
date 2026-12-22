"use client";
import "./styles.css";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahSwitch = forwardRef<
  ElementRef<typeof SwitchPrimitive.Root>,
  ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root ref={ref} className={cn("dov-switch", className)} {...props}>
    <SwitchPrimitive.Thumb className="dov-switch__thumb" />
  </SwitchPrimitive.Root>
));
DovahSwitch.displayName = "DovahSwitch";

/**
 * Toggle lever with a gold knob.
 *
 *   <label className="dov-switch__row">
 *     <DovahSwitch defaultChecked aria-label="HUD enabled" />
 *     <span>HUD</span>
 *   </label>
 */
export function DovahSwitchRow({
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
    <label className="dov-switch__row">
      <span className="dov-switch__row-label">{label}</span>
      <DovahSwitch checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange} />
    </label>
  );
}