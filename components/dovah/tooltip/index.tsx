"use client";
import "./styles.css";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahTooltipProvider = TooltipPrimitive.Provider;
export const DovahTooltip = TooltipPrimitive.Root;
export const DovahTooltipTrigger = TooltipPrimitive.Trigger;

export const DovahTooltipContent = forwardRef<
  ElementRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 6, children, ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <TooltipPrimitive.Portal container={portal}>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn("dov-tip", className)}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="dov-tip__arrow" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
});
DovahTooltipContent.displayName = "DovahTooltipContent";

/**
 * Hover hint in a dark engraved panel.
 *
 *   <DovahTooltipProvider>
 *     <DovahTooltip>
 *       <DovahTooltipTrigger asChild>
 *         <DovahButton variant="ghost">?</DovahButton>
 *       </DovahTooltipTrigger>
 *       <DovahTooltipContent>Health regenerates slowly.</DovahTooltipContent>
 *     </DovahTooltip>
 *   </DovahTooltipProvider>
 */
export function DovahTooltipHint({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <DovahTooltip>
      <DovahTooltipTrigger asChild>{children}</DovahTooltipTrigger>
      <DovahTooltipContent>{label}</DovahTooltipContent>
    </DovahTooltip>
  );
}