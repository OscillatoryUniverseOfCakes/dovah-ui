import "./styles.css";
import { useId, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface DovahSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Center ornament glyph — optional, the divider stays bare by default. */
  glyph?: string;
  vertical?: boolean;
  /**
   * Length, in rendered pixels, of the two strand-entry bands inside each
   * knot. The original vector strips are clipped to this length, so the
   * outer strands continue them flush into the ornament. 0 removes the
   * entry bands; the max (~12.1) is the full original length — the bands
   * then reach the plait exactly. Default: 12.1 (full entry).
   */
  entryLength?: number;
  /**
   * Fixed length (px) of each straight strand run (the "Divider Mid"
   * element) between the knots. When omitted the strands stretch with the
   * available row width (flex). Setting it pins the strand geometry, e.g.
   * side-by-side dividers keep identical strand lengths.
   */
  strandLength?: number;
}

/**
 * KnotSide — the "Journal Basic" terminal ornament, vectorised from the
 * original game resource with potrace: two entry tails merge into a diamond
 * plait where the strands over/under each other, ending in a stand with two
 * diagonal arms near the centre gap. Real over/under segments (no gap trick)
 * — honest on translucent panels.
 *
 * The two entry tails are dynamic paths drawn UNDER the vectorised plait, so
 * their length is a component prop (`entryLength`) while the weave still
 * passes over them where the original braid crosses — a true no-overlap
 * joint: outer strands end flush at the knot edge (flex gap 0) and the tails
 * continue them inside the knot.
 */
function KnotSide({ flip, entry }: { flip?: boolean; entry: number }) {
  const clipId = useId();
  return (
    <svg className="dov-separator__knot" viewBox="0 0 913 600" aria-hidden>
      {flip ? (
        <g transform="translate(913 0) scale(-1 1)">
          <KnotPaths entry={entry} clipId={clipId} />
        </g>
      ) : (
        <KnotPaths entry={entry} clipId={clipId} />
      )}
    </svg>
  );
}

/** viewBox units per rendered pixel of a 34px-wide knot */
const KNOT_UNITS_PER_PX = 913 / 34;
/** cap: the original tail reaches the plait at x=326 of 913 */
const KNOT_TAIL_MAX = 326;
/** entry band geometry — exact potrace strips: top y 201..259, bottom y 340..396 (of 600) */
const TOP_Y = 201;
const TOP_T = 58;
const BOT_Y = 340;
const BOT_T = 56;

function KnotPaths({ entry, clipId }: { entry: number; clipId: string }) {
  const L = Math.max(0, Math.min(Math.round(entry * KNOT_UNITS_PER_PX), KNOT_TAIL_MAX));
  return (
    <>
      {/* entry bands — the two straight strands of Divider-Mid continued into the
          knot: exact potrace strip geometry (y 201..259 / 340..396 of 600).
          They're drawn only up to `entry` length and pass UNDER the plait —
          at the default (full) length they reach the diamond exactly, at a
          short length they end flush with a clean vertical edge. */}
      <clipPath id={clipId}>
        <rect x="0" y="0" width={L} height="600" />
      </clipPath>
      <g clipPath={`url(#${clipId})`} fill="var(--dov-line-strong)">
        <path d={`M 0 ${TOP_Y} L ${L} ${TOP_Y} L ${L} ${TOP_Y + TOP_T} L 0 ${TOP_Y + TOP_T} Z`} />
        <path d={`M 0 ${BOT_Y} L ${L} ${BOT_Y} L ${L} ${BOT_Y + BOT_T} L 0 ${BOT_Y + BOT_T} Z`} />
      </g>
      <g fill="var(--dov-line-strong)">
        <path d="M720 594 l-1 -2 -2 -1 -2 -1 -8 -7 -7 -6 -9 -7 -8 -8 -22 -18 -21 -17 -8 -7 -8 -7 -5 -5 -5 -5 -6 -4 -5 -4 -9 -8 -9 -7 -4 -4 -4 -3 0 -1 0 -1 16 -15 16 -14 5 -5 5 -4 1 0 2 0 6 5 6 6 6 5 6 5 5 5 6 5 10 8 11 9 1 1 1 2 13 12 14 12 4 2 4 3 9 8 9 9 4 3 4 4 54 0 53 0 2 -1 2 -1 0 -236 0 -235 -2 -2 -2 -2 -53 0 -52 0 -7 5 -6 6 -8 6 -7 6 -5 4 -5 5 -5 4 -5 5 -8 6 -7 7 -7 5 -6 6 -3 2 -3 2 -7 6 -6 6 -10 7 -9 8 -3 2 -2 3 -4 3 -4 4 -5 4 -5 4 -6 5 -6 6 -6 4 -6 5 -6 5 -5 5 -12 10 -11 9 -3 3 -3 2 -6 5 -6 5 -5 4 -5 5 -3 3 -3 3 -6 4 -6 5 -6 6 -7 6 -4 3 -4 4 -2 0 -2 0 -11 -10 -10 -10 -10 -9 -9 -9 0 -1 0 -1 4 -3 4 -3 7 -7 8 -6 7 -6 8 -6 10 -9 10 -9 6 -5 6 -5 6 -5 6 -5 7 -6 8 -7 8 -6 9 -7 8 -8 9 -7 11 -10 12 -10 1 -2 2 -1 9 -8 9 -7 4 -4 5 -3 11 -10 12 -10 8 -7 8 -6 17 -15 18 -15 8 -7 8 -6 3 -3 3 -3 3 -1 2 -1 92 0 92 0 1 1 2 2 -1 294 0 295 -94 0 -94 0 0 -2z" />
        <path d="M405 540 l-17 -13 -5 -4 -4 -3 -14 -11 -13 -10 -4 -3 -4 -3 -9 -7 -8 -7 -13 -10 -13 -10 -1 0 0 0 -5 -4 -4 -3 -3 -3 -2 -2 -11 -8 -10 -8 -6 -5 -6 -4 0 -1 0 -1 41 0 41 0 11 8 11 9 2 2 3 2 5 4 6 4 1 1 2 2 5 4 5 4 2 1 2 2 11 8 12 9 4 3 5 4 3 -2 3 -1 3 -4 4 -3 0 0 1 0 23 -18 23 -18 4 -4 4 -3 8 -7 9 -6 18 -14 19 -15 1 -1 1 -1 11 -9 11 -8 6 -5 7 -5 5 -5 6 -5 0 0 1 0 33 -27 34 -26 0 -2 0 -2 -13 -10 -13 -11 -5 -3 -5 -3 -8 -7 -8 -7 -4 -3 -3 -3 -9 -6 -8 -6 -2 -2 -2 -1 0 -2 0 -2 2 -1 3 -1 4 -4 5 -3 3 -2 2 -2 7 -5 7 -5 3 -3 4 -2 3 2 3 1 14 12 15 12 23 18 23 18 16 12 16 12 5 4 5 4 0 1 0 1 -21 16 -20 17 -2 1 -1 2 -6 4 -6 5 -2 1 -3 2 -4 4 -4 4 -1 0 -1 0 -28 22 -28 23 -1 1 -1 1 -13 10 -13 11 -23 18 -23 18 -6 4 -5 5 -2 1 -3 2 -3 3 -3 3 -5 3 -4 4 -6 4 -5 5 -5 3 -4 4 -6 4 -5 5 -3 2 -2 1 -5 4 -5 4 -4 4 -3 3 -1 0 -1 0 -8 7 -8 6 -2 2 -2 2 -4 2 -3 3 -3 2 -2 3 -1 0 -1 0 -17 -14z" />
        <path d="M490 398 l-3 -3 -9 -8 -9 -7 -14 -12 -14 -12 -16 -14 -15 -13 -9 -8 -9 -7 -3 -2 -2 -2 -8 -7 -7 -6 -10 -8 -10 -8 -8 -7 -7 -6 -5 -5 -5 -4 -22 0 -21 0 0 -1 0 -1 3 -1 2 -2 2 -2 2 -2 7 -6 8 -6 5 -5 5 -4 8 -8 8 -7 6 -5 7 -6 1 0 2 0 4 3 4 3 14 13 14 12 3 3 3 3 5 4 5 4 6 5 6 4 8 8 8 7 8 7 9 8 11 8 10 9 12 10 12 11 9 7 9 8 8 7 9 7 5 5 6 5 -9 8 -8 8 -6 5 -5 5 -7 6 -6 5 -1 0 -2 0 -4 -3z" />
        <path d="M 326 340 l 4 -4 l 5 -3 l 9 -9 l 10 -9 l 2 0 l 2 0 l 4 3 l 4 4 l 3 3 l 4 4 l 6 5 l 6 5 l 7 6 l 7 6 l 0 1 l 0 2 l -7 5 l -7 6 l -3 3 l -3 3 l -5 3 l -4 4 l -9 7 l -8 8 l -2 1 l -2 2 l -23 0z" />
        <path d="M121 313 l-2 -2 -1 0 -2 0 -1 -2 -2 -2 -1 0 -1 0 -5 -4 -5 -4 -1 0 -1 -1 3 -2 3 -3 18 -14 18 -14 3 -3 4 -2 4 -4 4 -3 28 -22 28 -22 19 -15 19 -15 2 -2 3 -2 4 -3 4 -3 28 -22 28 -22 3 -2 2 -2 21 -16 20 -16 3 -2 2 -2 15 -12 15 -11 2 -2 3 -2 7 -7 8 -6 1 0 2 -1 8 6 8 7 6 4 6 5 1 1 2 1 8 7 9 7 1 1 2 1 13 10 14 11 1 1 2 2 10 8 10 8 3 2 4 3 0 1 0 2 -8 7 -8 7 -11 10 -10 9 -2 0 -1 0 -22 -17 -21 -17 -4 -3 -3 -3 -7 -5 -7 -6 -2 0 -3 0 -9 7 -9 7 -10 7 -9 8 -11 8 -11 9 -8 6 -8 6 -8 6 -8 6 -2 1 -3 2 -2 2 -2 2 -3 2 -2 2 -5 4 -5 4 -17 13 -17 12 -12 9 -11 9 -4 3 -5 4 -8 5 -7 6 -1 1 0 1 -5 3 -4 3 -1 1 -1 1 -4 3 -4 3 -4 3 -3 3 -4 2 -4 3 -4 3 -3 3 0 1 0 2 6 4 5 5 4 2 3 2 0 1 0 1 -40 0 -40 0 -1 -2z" />
      </g>
    </>
  );
}

/**
 * Strands — two parallel hairlines drawn as a stretchable SVG (viewBox 200x100,
 * preserveAspectRatio="none"), so their length follows the row while the
 * geometry (y, thickness in row-height units) exactly matches the knot entry
 * tails: y 38.333/61.333 of row height (potrace 201..259 / 340..396 of 600),
 * thickness 9.667/9.333 of 100 (== 58/56 of 600). Knots sit flush against the
 * strands (flex gap 0, no overlap) — the tails continue the strands inside
 * the knot, so the joint is one continuous line.
 */
function Strands({ length }: { length?: number }) {
  return (
    <svg
      className="dov-separator__strands"
      style={length !== undefined ? { width: length, flex: "none" } : undefined}
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <rect x="0" y="33.5" width="200" height="9.667" fill="var(--dov-line-strong)" />
      <rect x="0" y="56.667" width="200" height="9.333" fill="var(--dov-line-strong)" />
    </svg>
  );
}

export function DovahSeparator({
  className,
  glyph,
  vertical = false,
  entryLength = 12.1,
  strandLength,
  ...props
}: DovahSeparatorProps) {
  if (vertical) {
    return (
      <div
        role="separator"
        className={cn("dov-separator", "dov-separator--vertical", className)}
        {...props}
      >
        <span className="dov-separator__line" aria-hidden />
        {glyph ? (
          <span className="dov-separator__flourish" aria-hidden>
            {glyph}
          </span>
        ) : (
          <span className="dov-separator__flourish" aria-hidden />
        )}
        <span className="dov-separator__line" aria-hidden />
      </div>
    );
  }
  return (
    <div role="separator" className={cn("dov-separator", className)} {...props}>
      <Strands length={strandLength} />
      <KnotSide entry={entryLength} />
      {glyph ? (
        <span className="dov-separator__glyph" aria-hidden>
          {glyph}
        </span>
      ) : (
        <span className="dov-separator__gap" aria-hidden />
      )}
      <KnotSide flip entry={entryLength} />
      <Strands length={strandLength} />
    </div>
  );
}