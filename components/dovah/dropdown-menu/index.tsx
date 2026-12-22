"use client";
import "./styles.css";

import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahDropdown = DropdownPrimitive.Root;
export const DovahDropdownTrigger = DropdownPrimitive.Trigger;

export const DovahDropdownContent = forwardRef<
  ElementRef<typeof DropdownPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Content>
>(({ className, sideOffset = 6, ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <DropdownPrimitive.Portal container={portal}>
      <DropdownPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn("dov-menu dov-panel", className)}
        {...props}
      />
    </DropdownPrimitive.Portal>
  );
});
DovahDropdownContent.displayName = "DovahDropdownContent";

export const DovahDropdownItem = forwardRef<
  ElementRef<typeof DropdownPrimitive.Item>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Item>
>(({ className, ...props }, ref) => (
  <DropdownPrimitive.Item ref={ref} className={cn("dov-menu__item dov-caps", className)} {...props} />
));
DovahDropdownItem.displayName = "DovahDropdownItem";

export const DovahDropdownLabel = forwardRef<
  ElementRef<typeof DropdownPrimitive.Label>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Label>
>(({ className, ...props }, ref) => (
  <DropdownPrimitive.Label ref={ref} className={cn("dov-menu__label", className)} {...props} />
));
DovahDropdownLabel.displayName = "DovahDropdownLabel";

export const DovahDropdownSeparator = forwardRef<
  ElementRef<typeof DropdownPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof DropdownPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownPrimitive.Separator ref={ref} className={cn("dov-menu__sep", className)} {...props} />
));
DovahDropdownSeparator.displayName = "DovahDropdownSeparator";

/**
 * Stone list menu with keyboard support.
 *
 *   <DovahDropdown>
 *     <DovahDropdownTrigger asChild>
 *       <DovahButton>Weapons <span aria-hidden>▾</span></DovahButton>
 *     </DovahDropdownTrigger>
 *     <DovahDropdownContent>
 *       <DovahDropdownItem>Iron Sword</DovahDropdownItem>
 *       <DovahDropdownItem>…</DovahDropdownItem>
 *     </DovahDropdownContent>
 *   </DovahDropdown>
 */
export function DovahDropdownShortcut({ children, className }: { children?: ReactNode; className?: string }) {
  return <span className={cn("dov-menu__shortcut", className)}>{children}</span>;
}