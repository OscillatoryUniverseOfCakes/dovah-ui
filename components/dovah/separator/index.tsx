import "./styles.css";
import { type HTMLAttributes } from "react";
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
   * Length of the straight Mid section, in viewBox units.
   * 100 reproduces the original FULL tile exactly (1676+100 wide);
   * larger values stretch the two bars between the fixed knots.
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
 * The knot tails (57/59 units thick) end exactly at the bar edges, so the
 * bars continue them flush — pixel-continuous at both seams (verified).
 * The right knot is shifted by (midLength − 100) so its tails stay glued
 * to the stretched bars.
 */
const KNOT_PATHS = [
  "m 101,101 h 189 l 285,241 -44.4931,38.01381 C 530.69594,381.09338 268,159 268,159 H 159 V 633 H 268 L 388.9807,531.28218 436.83156,568 290,691 H 101 Z",
  "M 267,398 394,300.91077 434.32604,334 351.53328,398 590,586 676,515 h 83 L 590,652 c 0.0309,0.008 -323,-254 -323,-254 z",
  "m 472,460 c 0.59634,-0.0261 185.47217,-159.90628 185.47217,-159.90628 20.63384,17.44187 72.64157,56.68195 72.64157,56.68195 l -46.2259,0.21486 -166.16179,140.00824 z",
  "m 662,494 -52,-46 43,-36 32,25 h 254 v 57 z",
  "M 807,412 828,395 587,208 518.92572,263.55543 479,230 587,138 c 0,0 218.15675,171.62791 325,257 l -22,17 z",
  "M 857.08798,298.97651 939,299 v 58.87978 L 922,358 Z",
] as const;

const KNOT_W = 838;
const BAR_W = 100;
const BAR_TUCK = 3; // bars tuck this many units under each knot to hide the antialias seam
const BAR_Y1 = 197;
const BAR_T1 = 57;
const BAR_Y2 = 333;
const BAR_T2 = 59;
const H = 590;

export function DovahSeparator({
  className,
  size = "md",
  midLength = BAR_W,
  ...props
}: DovahSeparatorProps) {
  const mid = Math.max(1, midLength);
  const W = KNOT_W * 2 + mid;
  const shift = mid - BAR_W;
  return (
    <div
      role="separator"
      data-size={size}
      className={cn("dov-separator", className)}
      {...props}
    >
      <svg
        className="dov-separator__svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <g fill="var(--dov-line-strong)">
          {/* left knot: matrix copy, x 0..838 */}
          <g transform="matrix(1,0,0,-1,-101,691)">
            {KNOT_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
          {/* mid bars — continue the knot tails exactly (same bands); they
              tuck 3 units under each knot (drawn before the knots, so the
              overlap is hidden and the antialiased seam disappears) */}
          <path d={`m ${838 - BAR_TUCK},${BAR_Y1} v ${BAR_T1} h ${mid + 2 * BAR_TUCK} v -${BAR_T1} z`} />
          <path d={`m ${838 - BAR_TUCK},${BAR_Y2} v ${BAR_T2} h ${mid + 2 * BAR_TUCK} v -${BAR_T2} z`} />
          {/* right knot: rotated copy, pinned so its tails start at 838+mid */}
          <g transform={`translate(${shift},0) rotate(180,938.5,345.5)`}>
            {KNOT_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}