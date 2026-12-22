"use client";
import "./styles.css";

import * as SelectPrimitive from "@radix-ui/react-select";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahSelect = SelectPrimitive.Root;
export const DovahSelectGroup = SelectPrimitive.Group;
export const DovahSelectValue = SelectPrimitive.Value;

export const DovahSelectTrigger = forwardRef<
  ElementRef<typeof SelectPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger ref={ref} className={cn("dov-select dov-caps", className)} {...props}>
    {children}
    <SelectPrimitive.Icon className="dov-select__arrow" aria-hidden>
      <span>▾</span>
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
DovahSelectTrigger.displayName = "DovahSelectTrigger";

export const DovahSelectContent = forwardRef<
  ElementRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <SelectPrimitive.Portal container={portal}>
      <SelectPrimitive.Content
        ref={ref}
        position={position}
        className={cn("dov-select__content dov-panel", className)}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="dov-select__scroll">▲</SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="dov-select__viewport">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="dov-select__scroll">▼</SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
});
DovahSelectContent.displayName = "DovahSelectContent";

export const DovahSelectLabel = forwardRef<
  ElementRef<typeof SelectPrimitive.Label>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn("dov-select__label", className)} {...props} />
));
DovahSelectLabel.displayName = "DovahSelectLabel";

export const DovahSelectItem = forwardRef<
  ElementRef<typeof SelectPrimitive.Item>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item ref={ref} className={cn("dov-select__item dov-caps", className)} {...props}>
    <SelectPrimitive.ItemIndicator className="dov-select__check" aria-hidden>
      <span>✦</span>
    </SelectPrimitive.ItemIndicator>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
DovahSelectItem.displayName = "DovahSelectItem";

/**
 * SkyUI-style list select.
 *
 *   <DovahSelect defaultValue="iron">
 *     <DovahSelectTrigger aria-label="Material" />
 *     <DovahSelectContent>
 *       <DovahSelectItem value="iron">Iron</DovahSelectItem>
 *       <DovahSelectItem value="steel">Steel</DovahSelectItem>
 *     </DovahSelectContent>
 *   </DovahSelect>
 */
export function DovahSelectScrollButton({ children }: { children: ReactNode }) {
  return <span className="dov-select__scroll">{children}</span>;
}