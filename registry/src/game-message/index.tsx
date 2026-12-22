"use client";
import "./styles.css";

import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type DovahMessageTone = "quest" | "level" | "common" | "danger" | "gold";

const TONE_GLYPHS: Record<DovahMessageTone, string> = {
  quest: "◆",
  level: "✦",
  common: "▸",
  danger: "!",
  gold: "◆",
};

export interface DovahGameMessageProps {
  tone?: DovahMessageTone;
  title: string;
  text?: string;
  /** Auto-dismiss after N ms (0 = stays). */
  autoDismiss?: number;
  icon?: ReactNode;
  className?: string;
}

/**
 * One "Quest Updated" style HUD message. With autoDismiss it fades itself
 * out; pair several in a column for a message feed.
 *
 *   <DovahGameMessage tone="quest" title="Quest Updated" text="Dragon Rising" />
 */
export function DovahGameMessage({
  tone = "quest",
  title,
  text,
  autoDismiss = 0,
  icon,
  className,
}: DovahGameMessageProps) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (autoDismiss > 0) {
      const t = setTimeout(() => setGone(true), autoDismiss);
      return () => clearTimeout(t);
    }
  }, [autoDismiss]);
  if (gone) return null;
  return (
    <div className={cn("dov-msg", `dov-msg--${tone}`, className)} role="status">
      <span className="dov-msg__glyph dov-rune" aria-hidden>{icon ?? TONE_GLYPHS[tone]}</span>
      <div className="dov-msg__body">
        <div className="dov-msg__title dov-caps dov-engrave">{title}</div>
        {text ? <div className="dov-msg__text">{text}</div> : null}
      </div>
    </div>
  );
}

/**
 * A stacked HUD message feed (quest notifications, level ups, loot).
 *
 *   <DovahGameMessageFeed
 *     messages={[
 *       { tone: "quest", title: "Quest Started", text: "The Golden Claw" },
 *       { tone: "gold", title: "Loot", text: "+ 47 gold" },
 *     ]}
 *   />
 */
export function DovahGameMessageFeed({
  messages,
  className,
}: {
  messages: { tone?: DovahMessageTone; title: string; text?: string; icon?: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("dov-msg-feed", className)}>
      {messages.map((m, i) => (
        <DovahGameMessage key={i} tone={m.tone} title={m.title} text={m.text} icon={m.icon} />
      ))}
    </div>
  );
}