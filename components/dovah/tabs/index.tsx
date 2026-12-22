"use client";
import "./styles.css";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahTabs = TabsPrimitive.Root;

export const DovahTabsList = forwardRef<
  ElementRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List ref={ref} className={cn("dov-tabs", className)} {...props} />
));
DovahTabsList.displayName = "DovahTabsList";

export const DovahTabsTrigger = forwardRef<
  ElementRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger ref={ref} className={cn("dov-tabs__tab dov-caps dov-engrave", className)} {...props} />
));
DovahTabsTrigger.displayName = "DovahTabsTrigger";

export const DovahTabsContent = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content ref={ref} className={cn("dov-tabs__panel", className)} {...props} />
));
DovahTabsContent.displayName = "DovahTabsContent";

/**
 * Stone tab bar — the pause-menu Quests/Stats/System bar.
 *
 *   <DovahTabs defaultValue="quests">
 *     <DovahTabsList>
 *       <DovahTabsTrigger value="quests">Quests</DovahTabsTrigger>
 *       <DovahTabsTrigger value="stats">General Stats</DovahTabsTrigger>
 *     </DovahTabsList>
 *     <DovahTabsContent value="quests">…</DovahTabsContent>
 *   </DovahTabs>
 */
export function DovahTabsPanel({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <TabsPrimitive.Content value={value} className={cn("dov-tabs__panel", className)}>
      {children}
    </TabsPrimitive.Content>
  );
}