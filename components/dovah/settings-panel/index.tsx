"use client";
import "./styles.css";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DovahSettingsSection {
  id: string;
  title: string;
  content: ReactNode;
}

export interface DovahSettingsPanelProps {
  sections: DovahSettingsSection[];
  /** Optional navigation list — defaults to section titles. */
  nav?: { id: string; label: string; mark?: string }[];
  activeId?: string;
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * SkyUI-style settings panel: navigation on the left, sections and rows on
 * the right, optional footer with key hints.
 *
 *   <DovahSettingsPanel
 *     sections={[
 *       { id: "general", title: "General", content: <>…</> },
 *       { id: "controls", title: "Controls", content: <>…</> },
 *     ]}
 *   />
 */
export function DovahSettingsPanel({
  sections,
  nav,
  activeId,
  footer,
  className,
  style,
}: DovahSettingsPanelProps) {
  const [active, setActive] = useState(activeId ?? sections[0]?.id ?? "");
  const current = sections.find((s) => s.id === active) ?? sections[0];
  const navItems: { id: string; label: string; mark?: string }[] =
    nav ??
    sections.map((s) => ({ id: s.id, label: s.title }));

  return (
    <div className={cn("dov-settings dov-panel dov-corners", className)} style={style}>
      <div className="dov-settings__bar">
        {navItems.map((n) => (
          <button
            key={n.id}
            type="button"
            className={cn(
              "dov-settings__nav dov-caps dov-engrave",
              n.id === current?.id && "dov-settings__nav--active"
            )}
            onClick={() => setActive(n.id)}
          >
            {n.mark ? <span className="dov-settings__nav-rune dov-rune" aria-hidden>{n.mark}</span> : null}
            {n.label}
          </button>
        ))}
      </div>
      <div className="dov-settings__body" key={current?.id}>
        {current ? current.content : null}
      </div>
      {footer ? <div className="dov-settings__footer">{footer}</div> : null}
    </div>
  );
}