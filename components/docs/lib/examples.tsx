"use client";

import type { ReactNode } from "react";
import { DovahButton } from "@/components/dovah/button";
import { DovahBadge } from "@/components/dovah/badge";
import { DovahCard, DovahCardContent, DovahCardDescription, DovahCardFooter, DovahCardHeader, DovahCardTitle } from "@/components/dovah/card";
import { DovahInput } from "@/components/dovah/input";
import { DovahTextarea } from "@/components/dovah/textarea";
import { DovahLabel } from "@/components/dovah/label";
import { DovahSeparator } from "@/components/dovah/separator";
import { DovahKbd } from "@/components/dovah/kbd";
import { DovahProgress } from "@/components/dovah/progress";
import { DovahSkeleton } from "@/components/dovah/skeleton";
import { DovahAlert } from "@/components/dovah/alert";
import { DovahTable, DovahTableBody, DovahTableCell, DovahTableHead, DovahTableHeader, DovahTableRow } from "@/components/dovah/table";
import { DovahScrollArea } from "@/components/dovah/scroll-area";

export interface CompExample {
  el: ReactNode;
  code: string;
  note?: string;
  stage?: "stack";
  /**
   * Optional per-feature examples: instead of one "Live example +
   * Usage" pair, render each feature as its own block with a
   * Live/Usage tab switcher (used by DovahSeparator).
   */
  features?: { heading: string; el: ReactNode; code: string }[];
}

export const EXAMPLES: Record<string, CompExample> = {
  /* ================= basics ================= */
  button: {
    el: (
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <DovahButton>Carve</DovahButton>
        <DovahButton variant="solid">Solid</DovahButton>
        <DovahButton variant="steel">Steel</DovahButton>
        <DovahButton variant="ghost">Ghost</DovahButton>
        <DovahButton variant="danger">Danger</DovahButton>
        <DovahButton variant="outline">Outline</DovahButton>
        <DovahButton size="sm">Small</DovahButton>
        <DovahButton size="lg">Large</DovahButton>
        <DovahButton disabled>Locked</DovahButton>
      </div>
    ),
    code: `<DovahButton>Carve</DovahButton>
<DovahButton variant="solid">Solid</DovahButton>
<DovahButton variant="steel">Steel</DovahButton>
<DovahButton variant="ghost">Ghost</DovahButton>
<DovahButton variant="danger">Danger</DovahButton>
<DovahButton variant="outline">Outline</DovahButton>
<DovahButton size="sm">Small</DovahButton>
<DovahButton size="lg">Large</DovahButton>
<DovahButton disabled>Locked</DovahButton>`,
  },
  badge: {
    el: (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <DovahBadge tone="gold">Quest Updated</DovahBadge>
        <DovahBadge tone="steel">Steel</DovahBadge>
        <DovahBadge tone="health">Crippling Poison</DovahBadge>
        <DovahBadge tone="magicka">Apprentice</DovahBadge>
        <DovahBadge tone="stamina">Well Fed</DovahBadge>
        <DovahBadge tone="muted">Miscellaneous</DovahBadge>
        <DovahBadge tone="outline">Outline</DovahBadge>
      </div>
    ),
    code: `<DovahBadge tone="gold">Quest Updated</DovahBadge>
<DovahBadge tone="health">Crippling Poison</DovahBadge>
<DovahBadge tone="magicka">Apprentice</DovahBadge>`,
  },
  card: {
    el: (
      <div style={{ width: 340, maxWidth: "100%" }}>
        <DovahCard variant="filigree">
          <DovahCardHeader>
            <DovahCardTitle>College of Winterhold</DovahCardTitle>
            <DovahCardDescription>Inscription of the college</DovahCardDescription>
          </DovahCardHeader>
          <DovahCardContent>
            The oldest institution of magic in Skyrim. Paid in tuition and pride.
          </DovahCardContent>
          <DovahCardFooter>
            <DovahKbd>E</DovahKbd>
            <DovahButton variant="gold" size="sm">Enter</DovahButton>
          </DovahCardFooter>
        </DovahCard>
      </div>
    ),
    code: `<DovahCard variant="filigree">
  <DovahCardHeader>
    <DovahCardTitle>College of Winterhold</DovahCardTitle>
    <DovahCardDescription>Inscription of the college</DovahCardDescription>
  </DovahCardHeader>
  <DovahCardContent>The oldest institution of magic in Skyrim.</DovahCardContent>
  <DovahCardFooter>
    <DovahKbd>E</DovahKbd>
    <DovahButton variant="gold" size="sm">Enter</DovahButton>
  </DovahCardFooter>
</DovahCard>`,
    stage: "stack",
  },
  input: {
    el: (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320, maxWidth: "100%" }}>
        <DovahLabel mark="✧">Player Name</DovahLabel>
        <DovahInput placeholder="Name the hero…" defaultValue="Dovahkiin" />
        <DovahLabel mark="✦">Coin</DovahLabel>
        <DovahInput mono placeholder="0" defaultValue="2 380" />
        <DovahInput disabled placeholder="Locked box" />
      </div>
    ),
    code: `<DovahLabel mark="✧">Player Name</DovahLabel>
<DovahInput placeholder="Name the hero…" defaultValue="Dovahkiin" />

<DovahLabel mark="✦">Coin</DovahLabel>
<DovahInput mono placeholder="0" defaultValue="2 380" />`,
    stage: "stack",
  },
  textarea: {
    el: (
      <div style={{ width: 420, maxWidth: "100%" }}>
        <DovahTextarea
          defaultValue={
            "Jarl Ballin.\n\nThe Pale Pass is closed by snow again. I leave the sword with you — it sings in the cold, and it is a poor keeper of secrets.\n\n— K."
          }
          rows={6}
        />
      </div>
    ),
    code: `<DovahTextarea
  defaultValue={
    "Jarl Ballin.\\n\\nThe Pale Pass is closed by snow again."
  }
  rows={6}
/>`,
  },
  label: {
    el: (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <DovahLabel mark="✦">Waypoint</DovahLabel>
        <DovahLabel>Plain label</DovahLabel>
        <DovahLabel mark="ᛝ">Marked</DovahLabel>
      </div>
    ),
    code: `<DovahLabel mark="✦">Waypoint</DovahLabel>
<DovahLabel>Plain label</DovahLabel>`,
    stage: "stack",
  },
  separator: {
    el: <div style={{ minHeight: 120 }} />,
    code: "",
    features: [
      {
        heading: "The basic separator",
        el: (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 620, maxWidth: "100%" }}>
            <DovahSeparator />
          </div>
        ),
        code: `<DovahSeparator />

/* stretches to the parent width (block, flex row, grid cell);
   height follows the "md" type step of the surrounding text */`,
      },
      {
        heading: "Variants",
        el: (
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 620, maxWidth: "100%" }}>
            {(
              [
                ["Standard", <DovahSeparator key="s" />],
                ["Flipped", <DovahSeparator key="f" flipped />],
                ["Inverted", <DovahSeparator key="i" variant="inverted" />],
                ["Inverted fade", <DovahSeparator key="fd" variant="inverted" fade />],
              ] as [string, ReactNode][]
            ).map(([label, el]) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span className="dov-caps" style={{ fontSize: 11, color: "var(--dov-ink-dim)", whiteSpace: "nowrap", minWidth: 118, textAlign: "right" }}>
                  {label}
                </span>
                <div style={{ display: "flex", flex: 1 }}>{el}</div>
              </div>
            ))}
          </div>
        ),
        code: `<DovahSeparator />                    {/* knots at the edges */}
<DovahSeparator flipped />          {/* upside down (L2/R2 halves) */}
<DovahSeparator variant="inverted" />           {/* knots in the center,
                                                    facing each other; the
                                                    outer bar ends close
                                                    with the Divider_End
                                                    caps since no fade */}
<DovahSeparator variant="inverted" fade />      {/* bars dissolve toward
                                                    the edges */}`,
      },
      {
        heading: "Length and the grid",
        el: (
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 620, maxWidth: "100%" }}>
            {[100, 240, 400].map((n) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span className="dov-caps" style={{ fontSize: 11, color: "var(--dov-ink-dim)", whiteSpace: "nowrap", minWidth: 118, textAlign: "right" }}>
                  midLength={n}
                </span>
                <div style={{ display: "flex", flex: 1 }}>
                  <DovahSeparator midLength={n} />
                </div>
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 18, marginTop: 6 }}>
              <span className="dov-caps" style={{ gridColumn: "1 / span 3", fontSize: 11, color: "var(--dov-ink-dim)", alignSelf: "center" }}>
                col-start-3 / col-span-6
              </span>
              <div style={{ gridColumn: "3 / span 6" }}>
                <DovahSeparator />
              </div>
            </div>
          </div>
        ),
        code: `/* compact runs: midLength pins the bar run (viewBox units,
   100 = one tile of the original FULL drawing) */
<DovahSeparator midLength={100} />
<DovahSeparator midLength={240} />
<DovahSeparator midLength={400} />

/* …or let the parent grid set the width, with an inset.
   Tailwind utilities: grid-cols-* builds the template, col-start-*
   and col-span-* place the item — every class name maps to one CSS
   property (see https://tailwindcss.com/docs/styling-with-utility-classes,
   https://tailwindcss.com/docs/grid-template-columns,
   https://tailwindcss.com/docs/grid-column). */
<div className="grid grid-cols-12 gap-4">
  <div className="col-start-3 col-span-6">
    <DovahSeparator />
  </div>
</div>`,
      },
      {
        heading: "Size in em",
        el: (
          <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 620, maxWidth: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span className="dov-caps" style={{ fontSize: 19, whiteSpace: "nowrap" }}>Large — heading step</span>
              <DovahSeparator size="lg" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span className="dov-caps" style={{ fontSize: 15, whiteSpace: "nowrap" }}>Normal — text step</span>
              <DovahSeparator />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span className="dov-caps" style={{ fontSize: 11, whiteSpace: "nowrap" }}>Small — caption step</span>
              <DovahSeparator size="sm" />
            </div>
          </div>
        ),
        code: `/* sizes are type steps in em: sm = cap-height, md = text line,
   lg = 2em heading cap-height. Sized in em, they track the font
   size around them at every screen width. */
<DovahSeparator size="lg" />
<DovahSeparator />
<DovahSeparator size="sm" />`,
      },
    ],
    stage: "stack",
  },
  kbd: {
    el: (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <DovahKbd>Enter</DovahKbd>
        <DovahKbd>M</DovahKbd>
        <DovahKbd>Tab</DovahKbd>
        <DovahKbd className="dov-kbd--wide">Space</DovahKbd>
        <span style={{ fontSize: 13, color: "var(--dov-ink-dim)" }}>Toggle Active · Show on Map</span>
      </div>
    ),
    code: `<DovahKbd>Enter</DovahKbd> Toggle Active
<DovahKbd>M</DovahKbd> Show on Map`,
  },
  progress: {
    el: (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 420, maxWidth: "100%" }}>
        <DovahProgress value={62} tone="gold" showValue />
        <DovahProgress value={38} tone="magicka" />
        <DovahProgress value={100} tone="stamina" />
        <DovahProgress indeterminate tone="health" />
      </div>
    ),
    code: `<DovahProgress value={62} tone="gold" showValue />
<DovahProgress value={38} tone="magicka" />
<DovahProgress indeterminate tone="health" />`,
    stage: "stack",
  },
  skeleton: {
    el: (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 340, maxWidth: "100%" }}>
        <DovahSkeleton variant="panel" style={{ height: 110 }} />
        <DovahSkeleton variant="line" style={{ width: "80%" }} />
        <DovahSkeleton variant="line" style={{ width: "100%" }} />
        <DovahSkeleton variant="text" />
      </div>
    ),
    code: `<DovahSkeleton variant="panel" style={{ height: 110 }} />
<DovahSkeleton variant="line" style={{ width: "80%" }} />
<DovahSkeleton variant="line" style={{ width: "100%" }} />
<DovahSkeleton variant="text" />`,
    stage: "stack",
  },
  alert: {
    el: (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 460, maxWidth: "100%" }}>
        <DovahAlert tone="danger" title="Trap Sprung">A dwarven gear caught you. You lost 24 Health.</DovahAlert>
        <DovahAlert tone="gold" title="Word Wall">You have learned a new Word of Power.</DovahAlert>
        <DovahAlert tone="magicka" mark="☄" title="Enchanting">The soul gem hums with power.</DovahAlert>
      </div>
    ),
    code: `<DovahAlert tone="danger" title="Trap Sprung">
  A dwarven gear caught you. You lost 24 Health.
</DovahAlert>
<DovahAlert tone="gold" title="Word Wall">
  You have learned a new Word of Power.
</DovahAlert>`,
    stage: "stack",
  },
  table: {
    el: (
      <div style={{ width: 520, maxWidth: "100%" }}>
        <DovahTable>
          <DovahTableHeader>
            <DovahTableRow>
              <DovahTableHead>Item</DovahTableHead>
              <DovahTableHead>Weight</DovahTableHead>
              <DovahTableHead>Value</DovahTableHead>
            </DovahTableRow>
          </DovahTableHeader>
          <DovahTableBody>
            {[
              ["Iron Sword", "9", "45"],
              ["Steel War Axe", "14", "70"],
              ["Leather Shield", "5", "25"],
              ["Amethyst", "0.1", "120"],
            ].map(([name, w, v]) => (
              <DovahTableRow key={name}>
                <DovahTableCell>{name}</DovahTableCell>
                <DovahTableCell className="dov-table__num">{w}</DovahTableCell>
                <DovahTableCell className="dov-table__num">{v}</DovahTableCell>
              </DovahTableRow>
            ))}
          </DovahTableBody>
        </DovahTable>
      </div>
    ),
    code: `<DovahTable>
  <DovahTableHeader>
    <DovahTableRow>
      <DovahTableHead>Item</DovahTableHead>
      <DovahTableHead>Value</DovahTableHead>
    </DovahTableRow>
  </DovahTableHeader>
  <DovahTableBody>
    <DovahTableRow>
      <DovahTableCell>Iron Sword</DovahTableCell>
      <DovahTableCell className="dov-table__num">45</DovahTableCell>
    </DovahTableRow>
  </DovahTableBody>
</DovahTable>`,
  },
  "scroll-area": {
    el: (
      <div style={{ height: 190, width: 320, maxWidth: "100%" }}>
        <DovahScrollArea>
          <div style={{ padding: "2px 14px 14px 2px", fontSize: 13.5, lineHeight: 1.7, color: "var(--dov-ink-dim)" }}>
            {Array.from({ length: 24 }, (_, i) => (
              <p key={i} style={{ margin: "0 0 8px" }}>
                Entry {i + 1} — the journal remembers {i % 3 === 0 ? "a cold wind" : i % 3 === 1 ? "a tavern song" : "the weight of iron"}.
              </p>
            ))}
          </div>
        </DovahScrollArea>
      </div>
    ),
    code: `<DovahScrollArea style={{ height: 190 }}>
  {/* long content */}
</DovahScrollArea>`,
  },
};