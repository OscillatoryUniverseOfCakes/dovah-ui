"use client";
import "./styles.css";

import * as RadioPrimitive from "@radix-ui/react-radio-group";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const DovahRadioGroup = RadioPrimitive.Root;

export const DovahRadioItem = forwardRef<
  ElementRef<typeof RadioPrimitive.Item>,
  ComponentPropsWithoutRef<typeof RadioPrimitive.Item>
>(({ className, ...props }, ref) => (
  <RadioPrimitive.Item ref={ref} className={cn("dov-radio", className)} {...props}>
    <RadioPrimitive.Indicator className="dov-radio__dot" />
  </RadioPrimitive.Item>
));
DovahRadioItem.displayName = "DovahRadioItem";

/**
 * Circle-seal radio options.
 *
 *   <DovahRadioGroup defaultValue="warrior">
 *     <label className="dov-radio__row">
 *       <DovahRadioItem value="warrior" id="r-warrior" />
 *       <span>Warrior</span>
 *     </label>
 *   </DovahRadioGroup>
 */
export function DovahRadioRow({
  id,
  value,
  children,
}: {
  id: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <label className="dov-radio__row" htmlFor={id}>
      <DovahRadioItem value={value} id={id} />
      <span>{children}</span>
    </label>
  );
}