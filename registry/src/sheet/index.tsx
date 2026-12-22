"use client";
import "./styles.css";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahSheet = SheetPrimitive.Root;
export const DovahSheetTrigger = SheetPrimitive.Trigger;
export const DovahSheetClose = SheetPrimitive.Close;

type SheetSide = "left" | "right" | "top" | "bottom";

export const DovahSheetContent = forwardRef<
  ElementRef<typeof SheetPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SheetPrimitive.Content> & { side?: SheetSide }
>(({ className, side = "right", children, ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <SheetPrimitive.Portal container={portal}>
      <SheetPrimitive.Overlay className="dov-sheet__overlay" />
      <SheetPrimitive.Content
        ref={ref}
        className={cn("dov-sheet", `dov-sheet--${side}`, className)}
        {...props}
      >
        <div className="dov-sheet__grip" aria-hidden />
        <SheetPrimitive.Close className="dov-sheet__close" aria-label="Close">
          <span aria-hidden>✕</span>
        </SheetPrimitive.Close>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
});
DovahSheetContent.displayName = "DovahSheetContent";

export function DovahSheetHeader({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("dov-sheet__header", className)} {...props} />;
}

export function DovahSheetTitle({ className, ...props }: ComponentPropsWithoutRef<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title className={cn("dov-sheet__title dov-display dov-engrave", className)} {...props} />;
}

export function DovahSheetDescription(props: ComponentPropsWithoutRef<typeof SheetPrimitive.Description>) {
  return <SheetPrimitive.Description className="dov-sheet__desc" {...props} />;
}

/**
 * Side panel — inventory, journal or log drawer.
 *
 *   <DovahSheet>
 *     <DovahSheetTrigger asChild><DovahButton>Inventory</DovahButton></DovahSheetTrigger>
 *     <DovahSheetContent side="right">
 *       <DovahSheetHeader>
 *         <DovahSheetTitle>Inventory</DovahSheetTitle>
 *         <DovahSheetDescription>Carry 74 / 300</DovahSheetDescription>
 *       </DovahSheetHeader>
 *       …
 *     </DovahSheetContent>
 *   </DovahSheet>
 */
export function DovahSheetBody({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("dov-sheet__body", className)} {...props} />;
}

export function DovahSheetFooter({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("dov-sheet__footer", className)} {...props} />;
}