import "./styles.css";
import { type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type DovahMarkerType = "quest" | "location" | "city" | "dungeon";

export interface DovahCompassMarker {
  /** Bearing in degrees, 0..360. */
  bearing: number;
  type?: DovahMarkerType;
  /** Title for the marker. */
  label?: string;
  /** Make the marker the tracked (bellows-pulsing) one. */
  active?: boolean;
}

export interface DovahCompassProps {
  /** Current heading in degrees, 0..360. */
  heading?: number;
  markers?: DovahCompassMarker[];
  className?: string;
  style?: CSSProperties;
}

const CARDINALS = [
  { deg: 0, label: "N" },
  { deg: 90, label: "E" },
  { deg: 180, label: "S" },
  { deg: 270, label: "W" },
];

function markerLeft(bearing: number, heading: number): number | null {
  // relative offset in [-180, 180]
  let rel = ((bearing - heading + 540) % 360) - 180;
  if (Math.abs(rel) > 60) return null; // off-screen
  return 50 + (rel / 60) * 50; // project to 0..100%
}

/**
 * The horizon compass: cardinal letters, degree ticks and marker icons,
 * centered on the current heading.
 *
 *   <DovahCompass
 *     heading={132}
 *     markers={[
 *       { bearing: 132, label: "Saarthal", active: true },
 *       { bearing: 205, label: "Windhelm", type: "city" },
 *     ]}
 *   />
 */
export function DovahCompass({ heading = 0, markers = [], className, style }: DovahCompassProps) {
  const ticks = Array.from({ length: 25 }, (_, i) => (i - 12) * 5); // ±60° step 5°
  return (
    <div className={cn("dov-compass dov-panel", className)} style={style} role="navigation" aria-label="Compass">
      <div className="dov-compass__track">
        {/* degree ticks */}
        {ticks.map((t) => {
          const left = 50 + t * (50 / 60);
          const major = t % 15 === 0;
          return (
            <span
              key={t}
              className={cn("dov-compass__tick", major && "dov-compass__tick--major")}
              style={{ left: `${left}%` }}
              aria-hidden
            />
          );
        })}
        {/* cardinals */}
        {CARDINALS.map((c) => {
          const left = markerLeft(c.deg, heading);
          if (left === null) return null;
          return (
            <span
              key={c.label}
              className={cn("dov-compass__cardinal dov-caps", Math.abs(c.deg - heading) < 4 && "dov-compass__cardinal--on")}
              style={{ left: `${left}%` }}
            >
              {c.label}
            </span>
          );
        })}
        {/* markers */}
        {markers.map((m, i) => {
          const left = markerLeft(m.bearing, heading);
          if (left === null) return null;
          return (
            <span
              key={`${m.label ?? "m"}-${i}`}
              className={cn(
                "dov-compass__marker",
                `dov-compass__marker--${m.type ?? "quest"}`,
                m.active && "dov-compass__marker--active"
              )}
              style={{ left: `${left}%` }}
              title={m.label}
              aria-hidden
            >
              {m.type === "quest" || m.type === "dungeon" ? "◆" : "▲"}
            </span>
          );
        })}
        {/* center needle */}
        <span className="dov-compass__needle" aria-hidden />
      </div>
    </div>
  );
}