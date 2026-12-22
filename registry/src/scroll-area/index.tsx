"use client";
import "./styles.css";

import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahScrollArea = forwardRef<
  ElementRef<typeof ScrollAreaPrimitive.Root>,
  ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root ref={ref} className={cn("dov-scroll", className)} {...props}>
    <ScrollAreaPrimitive.Viewport className="dov-scroll__viewport">
      {children}
    </ScrollAreaPrimitive.Viewport>
    <ScrollAreaPrimitive.Scrollbar orientation="vertical" className="dov-scroll__bar dov-scroll__bar--v">
      <ScrollAreaPrimitive.Thumb className="dov-scroll__thumb" />
    </ScrollAreaPrimitive.Scrollbar>
    <ScrollAreaPrimitive.Scrollbar orientation="horizontal" className="dov-scroll__bar dov-scroll__bar--h">
      <ScrollAreaPrimitive.Thumb className="dov-scroll__thumb" />
    </ScrollAreaPrimitive.Scrollbar>
    <ScrollAreaPrimitive.Corner className="dov-scroll__corner" />
  </ScrollAreaPrimitive.Root>
));
DovahScrollArea.displayName = "DovahScrollArea";