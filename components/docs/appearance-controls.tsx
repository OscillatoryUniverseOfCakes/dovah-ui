"use client";

import { useDovahSettings, type DovahBackground } from "@/components/dovah/settings";

const BACKGROUNDS: { value: DovahBackground; label: string; mark: string }[] = [
  { value: "black", label: "Black", mark: "◆" },
  { value: "image", label: "Image", mark: "◈" },
];

/**
 * Header controls: page background (black / artwork) and the window-opacity
 * slider (0–70 %). Reads and writes the shell appearance state.
 */
export function AppearanceControls() {
  const { background, setBackground, windowOpacity, setWindowOpacity } = useDovahSettings();
  return (
    <div className="appearance-controls">
      <div className="appearance-controls__group" role="group" aria-label="Background">
        {BACKGROUNDS.map((b) => (
          <button
            key={b.value}
            type="button"
            className={`appearance-controls__btn${
              background === b.value ? " appearance-controls__btn--active" : ""
            }`}
            onClick={() => setBackground(b.value)}
            aria-pressed={background === b.value}
          >
            <span className="appearance-controls__mark" aria-hidden>
              {b.mark}
            </span>
            {b.label}
          </button>
        ))}
      </div>
      <div className="appearance-controls__slider">
        <span className="appearance-controls__label">Opacity</span>
        <input
          type="range"
          min={0}
          max={70}
          step={5}
          value={windowOpacity}
          onChange={(e) => setWindowOpacity(Number(e.target.value))}
          className="appearance-controls__range"
          style={{ "--dov-range-fill": `${windowOpacity}%` } as React.CSSProperties}
          aria-label="Window opacity"
        />
        <span className="appearance-controls__value">{windowOpacity}%</span>
      </div>
    </div>
  );
}