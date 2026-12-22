"use client";
import "./styles.css";

import { type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { tamrielClock, tamrielWeekday, tamrielMonth } from "@/components/dovah/calendar";

export interface DovahWaitDialProps {
  /** Time to start waiting from. */
  from: Date;
  /** Time the waiting ends at. */
  to: Date;
  /** Progress 0..100, clockwise. */
  progress?: number;
  /** Subtitle under the date, e.g. "wait menu". */
  subtitle?: string;
  /** Extra ring slots rendered at their angle (icons). */
  slots?: { angle: number; node: ReactNode; label?: string }[];
  /** "row" (horizontal, default) | "stack" */
  layout?: "row" | "stack";
  className?: string;
  style?: CSSProperties;
}

const RING_RUNES = "·····················";

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

/**
 * The wait dial: a stone ring that fills as the hours pass, Tamrielic time
 * and date in the centre — straight out of a modern wait menu.
 *
 *   <DovahWaitDial
 *     from={new Date(2026, 11, 21, 4, 4)}
 *     to={new Date(2026, 11, 21, 5, 4)}
 *     progress={38}
 *     subtitle="wait menu"
 *   />
 */
export function DovahWaitDial({
  from,
  to,
  progress = 0,
  subtitle,
  slots = [],
  layout = "row",
  className,
  style,
}: DovahWaitDialProps) {
  const size = 230;
  const cx = size / 2;
  const cy = size / 2;
  const pct = Math.min(100, Math.max(0, progress));
  const cone = `conic-gradient(from 0deg, var(--dov-accent) ${pct}%, transparent ${pct}%)`;
  return (
    <div className={cn("dov-wait", `dov-wait--${layout}`, className)} style={style}>
      <div className="dov-wait__dial" style={{ width: size, height: size }}>
        {/* dotted ring */}
        <svg className="dov-wait__rune-ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
          {RING_RUNES.split("").map((r, i) => {
            const p = polar(cx, cy, size / 2 - 14, (360 / RING_RUNES.length) * i);
            return (
              <text key={i} x={p.x} y={p.y} fontSize={9} textAnchor="middle" dominantBaseline="central" opacity="0.55">
                {r}
              </text>
            );
          })}
        </svg>
        {/* progress ring */}
        <div className="dov-wait__ring" style={{ background: cone }} aria-hidden>
          <div className="dov-wait__ring-hole" />
        </div>
        {/* ticks */}
        <div className="dov-wait__ticks" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="dov-wait__tick"
              style={{ "--dov-tick": `${i * 15}deg` } as CSSProperties}
            />
          ))}
        </div>
        {/* clock */}
        <div className="dov-wait__clock">
          <div className="dov-wait__time">
            <span className="dov-wait__time-num dov-rune">{tamrielClock(from)}</span>
            <span className="dov-wait__time-arrow dov-rune" aria-hidden>▸</span>
            <span className="dov-wait__time-num dov-rune dov-wait__time-num--to">{tamrielClock(to)}</span>
          </div>
          <div className="dov-wait__date dov-rune">
            {tamrielWeekday(from)}, {from.getDate()}, {tamrielMonth(from)} 201
          </div>
          {subtitle ? <div className="dov-wait__sub dov-caps">{subtitle}</div> : null}
        </div>
        {/* extra slots on the ring */}
        {slots.map((s, i) => {
          const p = polar(cx, cy, size / 2 - 34, s.angle);
          return (
            <span
              key={i}
              className="dov-wait__slot"
              style={{ left: p.x, top: p.y }}
              title={s.label}
            >
              {s.node}
            </span>
          );
        })}
      </div>
    </div>
  );
}