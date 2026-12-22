import "./styles.css";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DovahBadge, type DovahBadgeProps } from "@/components/dovah/badge";

export type DovahSchool = "destruction" | "restoration" | "illusion" | "alteration" | "conjuration";

export const SCHOOL_GLYPHS: Record<DovahSchool, string> = {
  destruction: "☄",
  restoration: "✚",
  illusion: "✦",
  alteration: "◈",
  conjuration: "⟢",
};

export interface DovahSpellCardProps {
  name: string;
  description?: string;
  school?: DovahSchool;
  level?: string; // "Novice" | "Apprentice" | "Adept" | "Expert" | "Master"
  cost?: number;
  glyph?: ReactNode;
  className?: string;
}

const LEVEL_TONE: Record<string, DovahBadgeProps["tone"]> = {
  Novice: "steel",
  Apprentice: "steel",
  Adept: "steel",
  Expert: "magicka",
  Master: "health",
};

/**
 * Spell-book card: school glyph, name, incantation, skill level and cost.
 *
 *   <DovahSpellCard
 *     name="Fire Storm"
 *     school="destruction"
 *     level="Master"
 *     cost={997}
 *     description="A 125 point fiery explosion centred on the caster…"
 *   />
 */
export function DovahSpellCard({
  name,
  description,
  school,
  level = "Novice",
  cost,
  glyph,
  className,
}: DovahSpellCardProps) {
  return (
    <div className={cn("dov-spell dov-panel dov-corners", className)}>
      <div className="dov-spell__head">
        <span className="dov-spell__glyph" aria-hidden>
          {glyph ?? (school ? SCHOOL_GLYPHS[school] : "✶")}
        </span>
        <h4 className="dov-spell__name dov-display dov-engrave">{name}</h4>
        <DovahBadge tone={LEVEL_TONE[level] ?? "steel"} className="dov-spell__level">
          {level}
        </DovahBadge>
      </div>
      {description ? <p className="dov-spell__desc">{description}</p> : null}
      <div className="dov-spell__foot">
        <span className="dov-spell__school dov-caps">{school ?? "school"}</span>
        {cost !== undefined ? (
          <span className="dov-spell__cost">
            <span className="dov-spell__cost-label dov-caps">Cost</span>
            <span className="dov-spell__cost-num dov-rune">{cost}</span>
          </span>
        ) : null}
      </div>
    </div>
  );
}