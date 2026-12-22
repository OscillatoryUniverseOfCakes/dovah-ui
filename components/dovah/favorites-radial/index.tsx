"use client";
import "./styles.css";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { DovahKbd } from "@/components/dovah/kbd";

export interface DovahFavoritesItem {
  key: string;
  label: string;
  glyph?: ReactNode;
  hotkey?: string;
}

export interface DovahFavoritesRadialProps {
  items: DovahFavoritesItem[];
  /** Radius of the ring in px. */
  radius?: number;
  /** Center glyph when the wheel is closed. */
  centerGlyph?: ReactNode;
  onSelect?: (item: DovahFavoritesItem) => void;
  className?: string;
}

/**
 * The favorites wheel: items arranged on a ring with hotkey chips, opening
 * from the centre glyph.
 *
 *   <DovahFavoritesRadial
 *     items={[
 *       { key: "s", label: "Steel Sword", glyph: "⚔", hotkey: "1" },
 *       { key: "h", label: "Healing", glyph: "✚", hotkey: "2" },
 *     ]}
 *   />
 */
export function DovahFavoritesRadial({
  items,
  radius = 130,
  centerGlyph = "✦",
  onSelect,
  className,
}: DovahFavoritesRadialProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const n = items.length;
  return (
    <div
      className={cn("dov-fav", open && "dov-fav--open", className)}
      style={{ width: radius * 2 + 40, height: radius * 2 + 40 }}
    >
      {items.map((item, i) => {
        const angle = (360 / n) * i - 90;
        const rad = (angle * Math.PI) / 180;
        const x = radius * Math.cos(rad);
        const y = radius * Math.sin(rad);
        return (
          <button
            key={item.key}
            type="button"
            className={cn(
              "dov-fav__item",
              active === item.key && "dov-fav__item--active",
              !open && "dov-fav__item--hidden"
            )}
            style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
            onClick={() => {
              setActive(item.key);
              onSelect?.(item);
            }}
            title={item.label}
            aria-label={item.label}
          >
            <span className="dov-fav__glyph" aria-hidden>{item.glyph ?? item.key.slice(0, 1).toUpperCase()}</span>
            {item.hotkey ? (
              <span className="dov-fav__hotkey" aria-hidden>
                <DovahKbd>{item.hotkey}</DovahKbd>
              </span>
            ) : null}
          </button>
        );
      })}
      <button
        type="button"
        className="dov-fav__center dov-rune"
        aria-label={open ? "Close favorites" : "Open favorites"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="dov-fav__center-glyph">{active ? items.find((i) => i.key === active)?.glyph ?? centerGlyph : centerGlyph}</span>
        <span className="dov-fav__center-label dov-caps">Favs</span>
      </button>
    </div>
  );
}