"use client";
import "./styles.css";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DovahScrollArea } from "@/components/dovah/scroll-area";
import { DovahCheckbox } from "@/components/dovah/checkbox";
import { DovahKbd } from "@/components/dovah/kbd";
import { DovahSeparator } from "@/components/dovah/separator";
import { DovahBadge } from "@/components/dovah/badge";
import { TamrielDate } from "@/components/dovah/calendar";

export type DovahQuestStatus = "active" | "completed" | "inactive" | "hidden";

export interface DovahQuest {
  id: string;
  title: string;
  status?: DovahQuestStatus;
  tag?: string;
  description?: string;
  objectives?: string[];
}

export interface DovahQuestJournalProps {
  quests: DovahQuest[];
  /** Initially selected quest id. */
  activeId?: string;
  /** Footer hint components — defaults to Enter/M (key hints). */
  footerHints?: ReactNode;
  date?: Date;
  className?: string;
}

const STATUS_MARKS: Record<DovahQuestStatus, string> = {
  active: "▸",
  completed: "☑",
  inactive: "·",
  hidden: "",
};

/**
 * Two-pane quest journal — the pause menu made of stone: list of quests on
 * the left, the tale with objectives on the right, hints and a Tamrielic
 * date in the footer.
 *
 *   <DovahQuestJournal
 *     quests={[
 *       { id: "q1", title: "First Lessons", status: "active",
 *         description: "I've been allowed to join the College…",
 *         objectives: ["Report to Mirabelle Ervine", "Cast a Mage Light spell"],
 *         tag: "College of Winterhold" },
 *       …
 *     ]}
 *   />
 */
export function DovahQuestJournal({
  quests,
  activeId,
  footerHints,
  date,
  className,
}: DovahQuestJournalProps) {
  const [selected, setSelected] = useState(activeId ?? quests[0]?.id ?? "");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);
  const current = quests.find((q) => q.id === selected) ?? quests[0];
  const shownDate = date ?? now;

  return (
    <div className={cn("dov-journal dov-panel dov-corners", className)}>
      <DovahScrollArea className="dov-journal__list">
        <div className="dov-journal__list-inner">
          <div className="dov-journal__list-cap dov-caps">Quests</div>
          {quests.map((q) => (
            <button
              key={q.id}
              type="button"
              className={cn(
                "dov-journal__entry dov-caps",
                q.status === "completed" && "dov-journal__entry--done",
                (q.status === "inactive" || q.status === "hidden") && "dov-journal__entry--dim",
                q.id === current?.id && "dov-journal__entry--current"
              )}
              onClick={() => setSelected(q.id)}
            >
              <span className="dov-journal__entry-mark" aria-hidden>{STATUS_MARKS[q.status ?? "inactive"]}</span>
              <span className="dov-journal__entry-title">{q.title}</span>
              {q.tag ? <DovahBadge tone="muted" className="dov-journal__entry-tag">{q.tag}</DovahBadge> : null}
            </button>
          ))}
        </div>
      </DovahScrollArea>

      <div className="dov-journal__rule" aria-hidden />

      <div className="dov-journal__detail">
        <DovahScrollArea className="dov-journal__detail-scroll">
          {current ? (
            <div key={current.id} className="dov-journal__detail-inner">
              <h3 className="dov-journal__title dov-display dov-engrave">
                <span className="dov-journal__flourish" aria-hidden>✦</span>
                {current.title}
                <span className="dov-journal__flourish" aria-hidden>✦</span>
              </h3>
              {current.description ? (
                <p className="dov-journal__desc">{current.description}</p>
              ) : null}
              {current.objectives && current.objectives.length > 0 ? (
                <>
                  <DovahSeparator className="dov-journal__sep" />
                  <div className="dov-journal__obj-cap dov-caps">Objectives</div>
                  <div className="dov-journal__objs">
                    {current.objectives.map((o, i) => (
                      <label key={i} className="dov-journal__obj">
                        <DovahCheckbox
                          checked={done[`${current.id}:${i}`] ?? false}
                          onCheckedChange={(c) => setDone((d) => ({ ...d, [`${current.id}:${i}`]: c === true }))}
                        />
                        <span className={cn("dov-journal__obj-text", done[`${current.id}:${i}`] && "dov-journal__obj-text--done")}>
                          {o}
                        </span>
                      </label>
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          ) : (
            <div className="dov-journal__empty dov-caps">No quests</div>
          )}
        </DovahScrollArea>
        <div className="dov-journal__footer">
          <div className="dov-journal__hints">
            {footerHints ?? (
              <>
                <DovahKbd>Enter</DovahKbd>
                <span className="dov-journal__hint-text dov-caps">Toggle Active</span>
                <DovahKbd>M</DovahKbd>
                <span className="dov-journal__hint-text dov-caps">Show on Map</span>
              </>
            )}
          </div>
          {shownDate ? <TamrielDate date={shownDate} /> : null}
        </div>
      </div>
    </div>
  );
}