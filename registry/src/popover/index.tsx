"use client";
import "./styles.css";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahPopover = PopoverPrimitive.Root;
export const DovahPopoverTrigger = PopoverPrimitive.Trigger;
export const DovahPopoverClose = PopoverPrimitive.Close;

export const DovahPopoverContent = forwardRef<
  ElementRef<typeof PopoverPrimitive.Content>,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, sideOffset = 6, ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <PopoverPrimitive.Portal container={portal}>
      <PopoverPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn("dov-pop dov-panel", className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
});
DovahPopoverContent.displayName = "DovahPopoverContent";

/**
 * Lightweight floating panel.
 *
 *   <DovahPopover>
 *     <DovahPopoverTrigger asChild><DovahButton variant="outline">Loot</DovahButton></DovahPopoverTrigger>
 *     <DovahPopoverContent className="dov-pop--sm">3 Septim, a lockpick.</DovahPopoverContent>
 *   </DovahPopover>
 */
export function DovahPopoverHint({
  label,
  side = "top",
  children,
  className,
}: {
  label: string;
  side?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <DovahPopover>
      <DovahPopoverTrigger asChild>{children}</DovahPopoverTrigger>
      <DovahPopoverContent side={side} className={cn("dov-pop--sm", className)}>
        {label}
      </DovahPopoverContent>
    </DovahPopover>
  );
}