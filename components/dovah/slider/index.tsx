"use client";
import "./styles.css";

import * as SliderPrimitive from "@radix-ui/react-slider";
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import { cn } from "@/lib/utils";

export const DovahSlider = forwardRef<
  ElementRef<typeof SliderPrimitive.Root>,
  ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root ref={ref} className={cn("dov-slider", className)} {...props}>
    <SliderPrimitive.Track className="dov-slider__track">
      <SliderPrimitive.Range className="dov-slider__range" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="dov-slider__thumb" aria-label="Value" />
  </SliderPrimitive.Root>
));
DovahSlider.displayName = "DovahSlider";

/**
 * Knob slider.
 *
 *   <DovahSlider defaultValue={[40]} max={100} step={1} aria-label="Volume" />
 */
export function DovahSliderWithValue({
  defaultValue = [50],
  max = 100,
  step = 1,
}: {
  defaultValue?: number[];
  max?: number;
  step?: number;
}) {
  return (
    <div className="dov-slider__wrap" >
      <DovahSlider defaultValue={defaultValue} max={max} step={step} />
    </div>
  );
}