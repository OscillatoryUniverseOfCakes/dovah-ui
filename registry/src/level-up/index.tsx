"use client";
import "./styles.css";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface DovahLevelUpProps {
  open?: boolean;
  /** Auto-hide after ms (0 = stays until closed via onClose). */
  autoDismiss?: number;
  onClose?: () => void;
  className?: string;
}

const RAYS = Array.from({ length: 12 });

/**
 * The LEVEL UP flash: pale radial rays and the two words that end every dungeon.
 *
 *   <DovahLevelUp open autoDismiss={3200} />
 */
export function DovahLevelUp({ open = false, autoDismiss = 3200, onClose, className }: DovahLevelUpProps) {
  const [gone, setGone] = useState(false);
  const [visible, setVisible] = useState(open);
  useEffect(() => {
    if (open) {
      setGone(false);
      setVisible(true);
      if (autoDismiss > 0) {
        const t = setTimeout(() => {
          setVisible(false);
          onClose?.();
        }, autoDismiss);
        return () => clearTimeout(t);
      }
    } else {
      setVisible(false);
    }
  }, [open, autoDismiss, onClose]);
  if (!open || gone || !visible) return null;
  return (
    <div className={cn("dov-level", className)} role="status" aria-label="Level up">
      <div className="dov-level__rays" aria-hidden>
        {RAYS.map((_, i) => (
          <span key={i} className="dov-level__ray" style={{ "--dov-ray": i } as CSSProperties} />
        ))}
      </div>
      <div className="dov-level__inner">
        <span className="dov-level__words dov-display dov-engrave">Level Up</span>
      </div>
    </div>
  );
}