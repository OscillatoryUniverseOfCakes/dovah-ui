import "./styles.css";
import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DovahSettingsRowProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  /** Glyph shown before the label. */
  mark?: string;
  /** Small hint under the row. */
  hint?: string;
  /** Right-side control (switch, select, input…). */
  control?: ReactNode;
  /** Short value displayed on the right before the control. */
  value?: ReactNode;
}

/**
 * One settings row — label, optional value, control — the SkyUI alphabet.
 *
 *   <DovahSettingsRow
 *     label="Font Size"
 *     value="Large"
 *     control={<DovahSelect … />}
 *     hint="Affects journal and dialog text"
 *   />
 */
export function DovahSettingsRow({
  className,
  label,
  mark,
  hint,
  control,
  value,
  ...props
}: DovahSettingsRowProps) {
  return (
    <div className={cn("dov-srow", className)} {...props}>
      <div className="dov-srow__main">
        <span className="dov-srow__label dov-caps">
          {mark ? <span className="dov-srow__mark dov-rune" aria-hidden>{mark}</span> : null}
          {label}
        </span>
        {hint ? <span className="dov-srow__hint">{hint}</span> : null}
      </div>
      <div className="dov-srow__side">
        {value !== undefined ? <span className="dov-srow__value dov-rune">{value}</span> : null}
        {control ? <span className="dov-srow__control">{control}</span> : null}
      </div>
    </div>
  );
}

export function DovahSettingsSectionTitle({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("dov-srow__section dov-caps", className)} {...props}>
      <span className="dov-srow__section-mark" aria-hidden>▸</span>
      {children}
    </div>
  );
}