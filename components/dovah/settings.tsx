"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

/** Page background: flat black, or the provided mountain artwork. */
export type DovahBackground = "black" | "image";

/** Window translucency in percent (0 = fully opaque, 70 = very see-through). */
export type DovahWindowOpacity = number;

type SettingsContextValue = {
  background: DovahBackground;
  setBackground: (background: DovahBackground) => void;
  windowOpacity: DovahWindowOpacity;
  setWindowOpacity: (opacity: DovahWindowOpacity) => void;
  /**
   * Ref to the `.dov-shell` element. Radix-portaled components
   * (dialog, dropdown, tooltip, …) render into it so scoped styles
   * apply to overlays too.
   */
  portalRef: RefObject<HTMLElement | null>;
};

export const DovahSettingsContext = createContext<SettingsContextValue | null>(null);

/**
 * Appearance context for Dovah UI. `DovahShell` creates it automatically; use
 * `useDovahSettings()` inside the shell to pick the page background and the
 * window opacity, or to grab the portal container for portaled overlays.
 */
export function DovahSettingsProvider({
  value,
  children,
}: {
  value: SettingsContextValue;
  children: ReactNode;
}) {
  return (
    <DovahSettingsContext.Provider value={value}>
      {children}
    </DovahSettingsContext.Provider>
  );
}

export function useDovahSettings(): SettingsContextValue {
  const ctx = useContext(DovahSettingsContext);
  if (!ctx) {
    throw new Error("useDovahSettings must be used inside <DovahShell>");
  }
  return ctx;
}

/** Convenience hook for components that portal Radix content. */
export function useDovahPortal() {
  const { portalRef } = useDovahSettings();
  return portalRef.current ?? undefined;
}