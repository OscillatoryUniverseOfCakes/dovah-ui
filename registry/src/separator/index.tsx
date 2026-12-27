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
   * viewBox units (100 = one tile of the original FULL drawing).
   * When omitted, the separator stretches to the full available width
   * of its parent (a grid cell with col-span-*, a flex row, a block),
   * and its width is independent of `size` — size only sets the height.
   */
  midLength?: number;
  /**
   * Where the knots sit:
   *   "standard" (default) — knots at the outer edges, tails inward;
   *   "inverted" — two knots facing each other near the center, the
   *     bars run from them outward to the edges.
   */
  variant?: "standard" | "inverted";
  /**
   * Flip the ornament vertically — the two bar bands swap places
   * (top band becomes the bottom one), using the L2/R2 knot halves.
   */
  flipped?: boolean;
  /**
   * Fade the bars out toward the outer edges (inverted variants) —
   * the lines dissolve instead of ending at a hard cut.
   */
  fade?: boolean;
}

/**
 * Hand-simplified potrace paths (user-edited in Inkscape): one shared
 * 6-path set used by all four knot halves.
 *
 * FULL tile geometry (viewBox 0 0 1776 590, y-down), original:
 *  - left knot  = same 6 paths under matrix(1,0,0,-1,-101,691)  → x 0..838
 *  - mid bars   = rect7: x 838..938, two bands y 197..254 / 333..392
 *  - right knot = same 6 paths under rotate(180,938.5,345.5)    → x 938..1776
 * The knot tails (57/59 units thick) end exactly at the bar edges.
 *
 * The user later added the vertically flipped halves:
 *  - _R2 = translate(-101,-101)           (tail right, bands at bottom)
 *  - _L2 = matrix(-1,0,0,1,939,-101)      (tail left,  bands at bottom)
 *
 * The component is a flex row of parts instead of one painted SVG:
 * fixed-ratio knot SVGs (838×590) and stretchable bars sections.
 * That makes width and height independent axes:
 *  - width  ← the parent (grid col-span / w-full / block width), or
 *             `midLength` when compact mode is requested explicitly;
 *  - height ← the `size` type step, in em.
 * The bars SVG draws its rects 4 units wider than its viewBox and is
 * clamped 4px under each knot (negative margins), which hides the
 * antialiased seam — verified pixel-continuous.
 *
 * Variant compositions (left → right):
 *  standard          [tailR]  [bars] [tailL]
 *  standard flipped  [tailR2] [bars] [tailL2]
 *  inverted          [bars] [tailL] [tailR] [bars]
 *  inverted flipped  [bars] [tailL2][tailR2] [bars]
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
const KNOT_W = 838;
const BAR_Y1 = 197;
const BAR_T1 = 57;
const BAR_Y2 = 333;
const BAR_T2 = 59;
const BAR_OVERLAP = 4; // bars draw 4 units wider and clamp 4px under each knot

/** The four knot halves from the user's Inkscape files. */
const KNOT_TRANSFORMS = {
  /** _R1: tail to the right, bands at top. */
  tailRight: "matrix(1,0,0,-1,-101,691)",
  /** _L1: tail to the left, bands at top. */
  tailLeft: "rotate(180,469.5,345.5)",
  /** _R2: tail to the right, bands at bottom (vertically flipped). */
  tailRightFlip: "translate(-101,-101)",
  /** _L2: tail to the left, bands at bottom (vertically flipped). */
  tailLeftFlip: "matrix(-1,0,0,1,939,-101)",
} as const;

type KnotName = keyof typeof KNOT_TRANSFORMS;

function KnotHalf({ name, className }: { name: KnotName; className?: string }) {
  return (
    <svg
      className={cn("dov-separator__knot", className)}
      viewBox={`0 0 ${KNOT_W} ${KNOT_H}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <g transform={KNOT_TRANSFORMS[name]}>
        {KNOT_PATHS.map((d, i) => (
          <path key={i} d={d} fill="var(--dov-line-strong)" />
        ))}
      </g>
    </svg>
  );
}

function BarsHalf({ side }: { side?: "left" | "right" }) {
  return (
    <div
      className={cn("dov-separator__bars", side && `dov-separator__bars--${side}`)}
      aria-hidden
    >
      <svg viewBox={`0 0 100 ${KNOT_H}`} preserveAspectRatio="none">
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
  );
}

/**
 * End caps (Divider_End_L1/_R1): a 100×195 bracket that closes the two
 * bar bands at the outer edge of an inverted separator. The paths are
 * shifted +197 units y so they live in the same 590-unit grid as the
 * bars — the cap bands land exactly on the bar bands (197..254 /
 * 333..392), making each joint a clean pixel seam.
 */
const END_CAPS = {
  left: "m 0,197 v 57.00049 79 V 392 H 99.99902 V 333.00049 H 56.99951 V 254 H 99.99902 V 197 Z",
  right: "m 99.99902,197 v 57.00049 79 V 392 H 0 V 333.00049 H 42.99951 V 254 H 0 V 197 Z",
} as const;

function EndCap({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={cn("dov-separator__end", `dov-separator__end--${side}`)}
      viewBox={`0 0 100 ${KNOT_H}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <path d={END_CAPS[side]} fill="var(--dov-line-strong)" />
    </svg>
  );
}

export function DovahSeparator({
  className,
  size = "md",
  midLength,
  variant = "standard",
  flipped = false,
  fade = false,
  style,
  ...props
}: DovahSeparatorProps) {
  const compact = midLength !== undefined;
  const inverted = variant === "inverted";
  const fadeActive = fade && inverted;

  // knot names for the left and right knots of the chosen composition
  const leftKnot: KnotName = flipped
    ? inverted
      ? "tailLeftFlip"
      : "tailRightFlip"
    : inverted
      ? "tailLeft"
      : "tailRight";
  const rightKnot: KnotName = flipped
    ? inverted
      ? "tailRightFlip"
      : "tailLeftFlip"
    : inverted
      ? "tailRight"
      : "tailLeft";

  return (
    <div
      role="separator"
      data-size={size}
      data-variant={variant}
      data-mid={compact ? "" : undefined}
      data-flipped={flipped ? "" : undefined}
      data-fade={fadeActive ? "" : undefined}
      className={cn("dov-separator", className)}
      style={
        compact
          ? ({ "--dov-sep-mid": Math.max(1, midLength), ...style } as CSSProperties)
          : style
      }
      {...props}
    >
      {inverted ? (
        <>
          {!fadeActive && <EndCap side="left" />}
          <BarsHalf side="left" />
          <KnotHalf name={leftKnot} />
          {/* gap keeps the "left : gap : right" bar runs at 1:1:1 of the
              available width, like the original reference drawing */}
          <div className="dov-separator__gap" aria-hidden />
          <KnotHalf name={rightKnot} />
          <BarsHalf side="right" />
          {!fadeActive && <EndCap side="right" />}
        </>
      ) : (
        <>
          <KnotHalf name={leftKnot} />
          <BarsHalf />
          <KnotHalf name={rightKnot} />
        </>
      )}
    </div>
  );
}