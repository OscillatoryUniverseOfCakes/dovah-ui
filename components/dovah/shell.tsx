"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { dovFontVariables } from "./fonts";
import {
  DovahSettingsProvider,
  type DovahBackground,
  type DovahWindowOpacity,
} from "./settings";
import "./styles.css";

/**
 * DovahShell: the root every Dovah UI component sits in. It loads the fonts
 * and the base stylesheets, holds the appearance state (background and
 * window opacity) and renders the page background.
 *
 *   <DovahShell>…</DovahShell>
 *   <DovahShell defaultBackground="image" defaultWindowOpacity={35}>…</DovahShell>
 *
 * Background: "black" (flat #000) or "image" (the bundled mountain artwork,
 * dimmed so text stays readable).
 * Window opacity: 0–70 percent; every panel, dialog, sheet, popover and card
 * in the library follows it through the `--dov-window-alpha` token.
 *
 * Runtime switching: `useDovahSettings()`.
 *
 * License: MIT
 */
export function DovahShell({
  defaultBackground = "black",
  defaultWindowOpacity = 0,
  className,
  children,
}: {
  defaultBackground?: DovahBackground;
  defaultWindowOpacity?: DovahWindowOpacity;
  className?: string;
  children: ReactNode;
}) {
  const [background, setBackground] = useState<DovahBackground>(defaultBackground);
  const [windowOpacity, setWindowOpacity] = useState<DovahWindowOpacity>(
    Math.min(70, Math.max(0, defaultWindowOpacity)),
  );
  const portalRef = useRef<HTMLElement | null>(null);
  const windowAlpha = 1 - windowOpacity / 100;
  return (
    <div className={`dov-root ${dovFontVariables}`}>
      <div
        ref={(el) => {
          portalRef.current = el;
        }}
        className={className ? `dov-shell ${className}` : "dov-shell"}
        data-background={background}
        style={{ "--dov-window-alpha": windowAlpha } as CSSProperties}
      >
        <DovahSettingsProvider value={{ background, setBackground, windowOpacity, setWindowOpacity, portalRef }}>
          {children}
        </DovahSettingsProvider>
      </div>
    </div>
  );
}