"use client";

import Link from "next/link";
import { catalog } from "@/registry/catalog.mjs";
import { GROUP_BY_NAME, GROUP_ORDER, type ComponentGroup } from "@/components/docs/lib/components";

export default function ComponentsIndexPage() {
  const byGroup = new Map<ComponentGroup, typeof catalog>();
  for (const c of catalog) {
    const g = GROUP_BY_NAME[c.name] ?? "hud";
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g)!.push(c);
  }
  return (
    <div className="docs-wrap docs-prose">
      <h1>The Armoury</h1>
      <p className="docs-lead">
        {catalog.length} components — from engraved buttons to the quest journal. Pick one; each page has a
        live example, the source to copy and the props it accepts.
      </p>
      {GROUP_ORDER.map((g) => {
        const items = byGroup.get(g.id) ?? [];
        if (items.length === 0) return null;
        return (
          <div key={g.id}>
            <h2>{g.label}</h2>
            <div className="comp-grid">
              {items.map((c) => (
                <Link key={c.name} href={`/components/${c.name}`} className="comp-grid__card">
                  <span className="comp-grid__name">{c.name}</span>
                  <span className="comp-grid__desc">{c.description}</span>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}