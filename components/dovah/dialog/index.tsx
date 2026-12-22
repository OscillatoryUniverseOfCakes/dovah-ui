"use client";
import "./styles.css";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useDovahPortal } from "@/components/dovah/settings";

export const DovahDialog = DialogPrimitive.Root;
export const DovahDialogTrigger = DialogPrimitive.Trigger;
export const DovahDialogClose = DialogPrimitive.Close;

export const DovahDialogContent = forwardRef<
  ElementRef<typeof DialogPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const portal = useDovahPortal();
  return (
    <DialogPrimitive.Portal container={portal}>
      <DialogPrimitive.Overlay className="dov-dialog__overlay" />
      <DialogPrimitive.Content
        ref={ref}
        className={cn("dov-dialog dov-panel dov-corners", className)}
        {...props}
      >
        <DialogPrimitive.Close className="dov-dialog__close" aria-label="Close">
          <span aria-hidden>✕</span>
        </DialogPrimitive.Close>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
DovahDialogContent.displayName = "DovahDialogContent";

export function DovahDialogHeader({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("dov-dialog__header", className)} {...props} />;
}

export function DovahDialogTitle({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title className={cn("dov-dialog__title dov-display dov-engrave", className)} {...props}>
      {children}
    </DialogPrimitive.Title>
  );
}

export function DovahDialogDescription(
  props: ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
) {
  return <DialogPrimitive.Description className="dov-dialog__desc" {...props} />;
}

/**
 * Modal over a darkened world.
 *
 *   <DovahDialog>
 *     <DovahDialogTrigger asChild><DovahButton>Open</DovahButton></DovahDialogTrigger>
 *     <DovahDialogContent>
 *       <DovahDialogHeader>
 *         <DovahDialogTitle>Letter from the Jarl</DovahDialogTitle>
 *         <DovahDialogDescription>…</DovahDialogDescription>
 *       </DovahDialogHeader>
 *       <div className="dov-dialog__body">…</div>
 *       <div className="dov-dialog__footer">…</div>
 *     </DovahDialogContent>
 *   </DovahDialog>
 */
export function DovahDialogFooter({ className, ...props }: ComponentPropsWithoutRef<"div"> & { children?: ReactNode }) {
  return <div className={cn("dov-dialog__footer", className)} {...props} />;
}