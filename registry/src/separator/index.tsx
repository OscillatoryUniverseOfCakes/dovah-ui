import "./styles.css";
import { type CSSProperties, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Height of the ornament, in type steps:
   *   "sm" — cap-height of the surrounding text (a capital letter),
   *   "md" — text line height (default),
   *   "lg" — cap-height of a 2em-size heading.
   * The svg is sized in em, so it stays proportional to the text
   * at any font-size and screen size.
   */
  size?: "sm" | "md" | "lg";
  /**
   * Compact mode — set the straight mid-section to this length, in
   * viewBox units (100 = the original FULL tile). When omitted, the
   * separator stretches to the full available width of its parent
   * (a grid cell with col-span-*, a flex row, a block), and its width
   * is independent of `size` — size only controls the height.
   */
  midLength?: number;
}

/**
 * Hand-simplified potrace paths (user-edited in Inkscape): one shared
 * 6-path set used by both knot halves.
 *
 * FULL tile geometry (viewBox 0 0 1776 590, y-down):
 *  - left knot  = same 6 paths under matrix(1,0,0,-1,-101,691)  → x 0..838
 *  - mid bars   = rect7: x 838..938, two bands y 197..254 / 333..392
 *  - right knot = same 6 paths under rotate(180,938.5,345.5)    → x 938..1776
 * The knot tails (57/59 units thick) end exactly at the bar edges.
 *
 * The component is a flex row of three parts instead of one painted SVG:
 * two fixed-ratio knot SVGs (838×590) and a stretchable bars section
 * between them. That makes width and height independent axes:
 *  - width  ← the parent (grid col-span / w-full / block width), or
 *             `midLength` when compact mode is requested explicitly;
 *  - height ← the `size` type step, in em.
 * The bars SVG draws its rects 4 units wider than its viewBox and is
 * clamped 4px under each knot (negative margins), which hides the
 * antialiased seam — verified pixel-continuous on the original tile.
 */
const KNOT_PATHS = [
  "m 101,101 h 189 l 285,241 -44.4931,38.01381 C 530.69594,381.09338 268,159 268,159 H 159 V 633 H 268 L 388.9807,531.28218 436.83156,568 290,691 H 101 Z",
  "M 267,398 394,300.91077 434.32604,334 351.53328,398 590,586 676,515 h 83 L 590,652 c 0.0309,0.008 -323,-254 -323,-254 z",
  "m 472,460 c 0.59634,-0.0261 185.47217,-159.90628 185.47217,-159.90628 20.63384,17.44187 72.64157,56.68195 72.64157,56.68195 l -46.2259,0.21486 -166.16179,140.00824 z",
  "m 662,494 -52,-46 43,-36 32,25 h 254 v 57 z",
  "M 807,412 828,395 587,208 518.92572,263.55543 479,230 587,138 c 0,0 218.15675,171.62791 325,257 l -22,17 z",
  "M 857.08798,298.97651 939,299 v 58.87978 L 922,358 Z",
] as const;

const KNOT_H = 590;
const BAR_Y1 = 197;
const BAR_T1 = 57;
const BAR_Y2 = 333;
const BAR_T2 = 59;
const BAR_OVERLAP = 4; // bars draw 4 units wider and clamp 4px under each knot

export function DovahSeparator({
  className,
  size = "md",
  midLength,
  style,
  ...props
}: DovahSeparatorProps) {
  const compact = midLength !== undefined;
  return (
    <div
      role="separator"
      data-size={size}
      data-mid={compact ? "" : undefined}
      className={cn("dov-separator", className)}
      style={
        compact
          ? ({ "--dov-sep-mid": Math.max(1, midLength), ...style } as CSSProperties)
          : style
      }
      {...props}
    >
      <svg
        className="dov-separator__knot"
        viewBox={`0 0 838 ${KNOT_H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <g transform="matrix(1,0,0,-1,-101,691)">
          {KNOT_PATHS.map((d, i) => (
            <path key={i} d={d} fill="var(--dov-line-strong)" />
          ))}
        </g>
      </svg>
      <div className="dov-separator__bars" aria-hidden>
        <svg viewBox={`0 0 ${BAR_OVERLAP * 2 + 100} ${KNOT_H}`} preserveAspectRatio="none">
          <path
            d={`m ${-BAR_OVERLAP},${BAR_Y1} v ${BAR_T1} h ${100 + BAR_OVERLAP * 2} v -${BAR_T1} z`}
            fill="var(--dov-line-strong)"
          />
          <path
            d={`m ${-BAR_OVERLAP},${BAR_Y2} v ${BAR_T2} h ${100 + BAR_OVERLAP * 2} v -${BAR_T2} z`}
            fill="var(--dov-line-strong)"
          />
        </svg>
      </div>
      <svg
        className="dov-separator__knot"
        viewBox={`0 0 838 ${KNOT_H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <g transform="rotate(180,469.5,345.5)">
          {KNOT_PATHS.map((d, i) => (
            <path key={i} d={d} fill="var(--dov-line-strong)" />
          ))}
        </g>
      </svg>
    </div>
  );
}