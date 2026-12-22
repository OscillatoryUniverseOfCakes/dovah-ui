"use client";
import "./styles.css";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahAccordion = AccordionPrimitive.Root;

export const DovahAccordionItem = forwardRef<
  ElementRef<typeof AccordionPrimitive.Item>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("dov-acc__item", className)} {...props} />
));
DovahAccordionItem.displayName = "DovahAccordionItem";

export const DovahAccordionTrigger = forwardRef<
  ElementRef<typeof AccordionPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="dov-acc__header">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn("dov-acc__trigger dov-caps dov-engrave", className)}
      {...props}
    >
      <span className="dov-acc__chevron dov-rune" aria-hidden>▸</span>
      {children}
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
DovahAccordionTrigger.displayName = "DovahAccordionTrigger";

export const DovahAccordionContent = forwardRef<
  ElementRef<typeof AccordionPrimitive.Content>,
  ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content ref={ref} className="dov-acc__content-wrap" {...props}>
    <div className={cn("dov-acc__content", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
DovahAccordionContent.displayName = "DovahAccordionContent";

/**
 * Collapsible journal sections.
 *
 *   <DovahAccordion type="single" collapsible>
 *     <DovahAccordionItem value="tomes">
 *       <DovahAccordionTrigger>Arcane Tomes</DovahAccordionTrigger>
 *       <DovahAccordionContent>…</DovahAccordionContent>
 *     </DovahAccordionItem>
 *   </DovahAccordion>
 */
export function DovahAccordionSection({
  value,
  title,
  children,
}: {
  value: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <DovahAccordionItem value={value}>
      <DovahAccordionTrigger>{title}</DovahAccordionTrigger>
      <DovahAccordionContent>{children}</DovahAccordionContent>
    </DovahAccordionItem>
  );
}