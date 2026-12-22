import "./styles.css";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DovahStatBar, type DovahStatSize } from "@/components/dovah/stat-bar";

export interface DovahAttributeClusterProps {
  health?: { value: number; max?: number; icon?: ReactNode };
  magicka?: { value: number; max?: number; icon?: ReactNode };
  stamina?: { value: number; max?: number; icon?: ReactNode };
  level?: number;
  gold?: number;
  size?: DovahStatSize;
  className?: string;
}

/**
 * The HUD attribute cluster: Health, Magicka, Stamina with the level seal
 * and a gold count — the whole bottom-left corner of Skyrim.
 *
 *   <DovahAttributeCluster
 *     health={{ value: 74 }} magicka={{ value: 38 }} stamina={{ value: 55 }}
 *     level={45} gold={2380}
 *   />
 */
export function DovahAttributeCluster({
  health,
  magicka,
  stamina,
  level,
  gold,
  size = "md",
  className,
}: DovahAttributeClusterProps) {
  return (
    <div className={cn("dov-cluster dov-panel", className)}>
      <div className="dov-cluster__bars">
        {health ? (
          <DovahStatBar tone="health" value={health.value} max={health.max ?? 100} size={size} label={health.icon ? undefined : "Health"} icon={health.icon} lowAt={25} />
        ) : null}
        {magicka ? (
          <DovahStatBar tone="magicka" value={magicka.value} max={magicka.max ?? 100} size={size} label={magicka.icon ? undefined : "Magicka"} icon={magicka.icon} lowAt={15} />
        ) : null}
        {stamina ? (
          <DovahStatBar tone="stamina" value={stamina.value} max={stamina.max ?? 100} size={size} label={stamina.icon ? undefined : "Stamina"} icon={stamina.icon} lowAt={15} />
        ) : null}
      </div>
      <div className="dov-cluster__side">
        {level !== undefined ? (
          <div className="dov-cluster__level" title={`Level ${level}`}>
            <span className="dov-cluster__level-num dov-rune">{level}</span>
            <span className="dov-cluster__level-cap dov-caps">Lvl</span>
          </div>
        ) : null}
        {gold !== undefined ? (
          <div className="dov-cluster__gold" aria-label={`${gold} gold`}>
            <span className="dov-cluster__gold-rune dov-rune" aria-hidden>✦</span>
            <span className="dov-cluster__gold-num dov-rune">
              {gold.toLocaleString("en-US")}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}