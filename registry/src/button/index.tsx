import "./styles.css";
import { Slot } from "@radix-ui/react-slot";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type DovahButtonVariant =
  | "default" // carved stone
  | "solid" // the light plate, primary action
  | "gold" // legacy alias of solid
  | "steel" // SkyUI monochrome plate
  | "ghost" // bare, engraved text only
  | "danger" // blood red
  | "outline"; // filigree double border

type DovahButtonSize = "sm" | "md" | "lg" | "icon";

export interface DovahButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DovahButtonVariant;
  size?: DovahButtonSize;
  asChild?: boolean;
}

/**
 * Carved-stone action button. Variants: default (stone), solid (light plate),
 * steel, ghost, danger, outline.
 *
 *   <DovahButton variant="solid" size="lg">Begin the Climb</DovahButton>
 */
export const DovahButton = forwardRef<HTMLButtonElement, DovahButtonProps>(
  (
    { className, variant = "default", size = "md", asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn("dov-button", `dov-button--${variant}`, `dov-button--${size}`, className)}
        {...props}
      />
    );
  }
);
DovahButton.displayName = "DovahButton";