"use client";

import Link from "next/link";
import { catalog } from "@/registry/catalog.mjs";
import { GROUP_BY_NAME, GROUP_ORDER, type ComponentGroup } from "@/components/docs/lib/components";
import { DovahButton } from "@/components/dovah/button";
import { DovahSeparator } from "@/components/dovah/separator";
import { DovahCompass } from "@/components/dovah/compass";
import { DovahAttributeCluster } from "@/components/dovah/attribute-cluster";
import { DovahFavoritesRadial } from "@/components/dovah/favorites-radial";
import { DovahGameMessage } from "@/components/dovah/game-message";
import { useDovahSettings, type DovahBackground } from "@/components/dovah/settings";
import { CopyButton } from "@/components/docs/copy-button";

const GROUNDS: { value: DovahBackground; name: string; desc: string }[] = [
  {
    value: "black",
    name: "Black",
    desc: "Flat #000 — the vanilla console: ink on void, nothing between you and the type.",
  },
  {
    value: "image",
    name: "Image",
    desc: "The mountain artwork, dimmed for type. Panels turn to glass over it.",
  },
];

export default function HomePage() {
  const { background, setBackground, windowOpacity } = useDovahSettings();
  const byGroup = new Map<ComponentGroup, typeof catalog>();
  for (const c of catalog) {
    const g = GROUP_BY_NAME[c.name] ?? "hud";
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g)!.push(c);
  }
  return (
    <div className="docs-wrap">
      {/* ================= hero ================= */}
      <section className="hero">
        <h1 className="hero__title">Dovah UI</h1>
        <p className="hero__tag">
          A shadcn component library carved in the spirit of Skyrim — stone, steel and bone,
          from health bars to the quest journal. Copy the source, own every line.
        </p>
        <div className="hero__actions">
          <DovahButton variant="solid" size="lg" asChild>
            <Link href="/components">Browse the Armoury</Link>
          </DovahButton>
          <DovahButton variant="outline" size="lg" asChild>
            <Link href="/installation">Installation</Link>
          </DovahButton>
        </div>
        <DovahSeparator className="hero__sep" size="sm" midLength={100} />
        <div className="install-block" style={{ maxWidth: 560, margin: "26px auto 0", textAlign: "left" }}>
          <div className="docs-code__label">Quick start</div>
          <pre><code>pnpm dlx shadcn@latest add https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-{"{name}"}.json</code></pre>
          <CopyButton text={`pnpm dlx shadcn@latest add https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-{name}.json`} />
        </div>
      </section>

      {/* ================= hud scene ================= */}
      <section className="hud-scene" aria-label="Live HUD demo">
        <div className="hud-scene__sky" aria-hidden />
        <div className="hud-scene__inner">
          <div className="hud-scene__top">
            <DovahCompass
              heading={132}
              markers={[
                { bearing: 132, type: "dungeon", label: "Saarthal", active: true },
                { bearing: 205, type: "city", label: "Windhelm" },
                { bearing: 74, type: "location", label: "Shrine of Azura" },
                { bearing: 168, type: "quest", label: "Bandit camp" },
                { bearing: 250, type: "location", label: "Mistwatch" },
              ]}
            />
          </div>
          <div className="hud-scene__bottom">
            <DovahAttributeCluster
              health={{ value: 74, max: 110 }}
              magicka={{ value: 38, max: 90 }}
              stamina={{ value: 55, max: 100 }}
              level={45}
              gold={2380}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 260 }}>
              <DovahGameMessage tone="quest" title="Quest Updated" text="Saarthal discovered" />
              <DovahGameMessage tone="level" title="Skill Raised" text="Alteration (100)" />
            </div>
            <div className="hud-scene__radial">
              <DovahFavoritesRadial
                items={[
                  { key: "sword", label: "Steel Sword", glyph: "⚔", hotkey: "1" },
                  { key: "bow", label: "Hunting Bow", glyph: "➶", hotkey: "2" },
                  { key: "heal", label: "Healing", glyph: "✚", hotkey: "3" },
                  { key: "fire", label: "Fireball", glyph: "☄", hotkey: "4" },
                  { key: "pot", label: "Potion", glyph: "❋", hotkey: "6" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= appearance ================= */}
      <div className="docs-prose">
        <h2>One HUD, two grounds</h2>
      </div>
      <p className="docs-lead">
        Pick the ground — flat black or the mountain artwork — then slide window opacity in the
        header (0–70%) to see how much of the world shows through the panels.
      </p>
      <div className="theme-row">
        {GROUNDS.map((g) => (
          <button
            key={g.value}
            type="button"
            className={`theme-card ${background === g.value ? "theme-card--active" : ""}`}
            onClick={() => setBackground(g.value)}
          >
            <div className={`theme-card__swatch ${g.value === "black" ? "theme-card__swatch--black" : "theme-card__swatch--image"}`}>
              <span className={`theme-card__bar ${g.value === "black" ? "theme-card__bar--black" : "theme-card__bar--image"}`} />
            </div>
            <div className="theme-card__body">
              <div className="theme-card__name">{g.name}</div>
              <div className="theme-card__desc">{g.desc}</div>
            </div>
          </button>
        ))}
      </div>
      <p className="docs-guide" style={{ maxWidth: 640, margin: "18px auto 0" }}>
        Window opacity is currently <strong>{windowOpacity}%</strong>. Every panel, dialog, sheet,
        popover and card follows it through the <code>--dov-window-alpha</code> token — one knob for
        the whole interface.
      </p>

      {/* ================= catalogue ================= */}
      <div className="docs-prose">
        <h2>The Armoury</h2>
      </div>
      <p className="docs-lead">{catalog.length} components, each installed on its own and styled inside .dov-shell.</p>
      {GROUP_ORDER.map((g) => {
        const items = byGroup.get(g.id) ?? [];
        if (items.length === 0) return null;
        return (
          <div key={g.id}>
            <h3 className="docs-prose__h3">{g.label}</h3>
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

      {/* ================= how it works ================= */}
      <div className="docs-prose">
        <h2>Built like a mod</h2>
      </div>
      <div className="grid-2 docs-prose">
        <div>
          <p>
            Dovah UI is a <strong>shadcn registry</strong>: the CLI copies the source straight into{" "}
            <code>components/dovah</code>, so you own every line, patch it, fork it. Styles are scoped to{" "}
            <code>.dov-shell</code> and leave the rest of your app untouched.
          </p>
          <p>
            Every styled element is driven by <strong>design tokens</strong> (CSS variables). The shell
            holds the appearance state — background and window opacity — and Radix ports are wired into
            it, so dialogs and menus inherit the stone and steel of wherever they land.
          </p>
        </div>
        <div>
          <p>Short alias after registering the registry once:</p>
          <div className="install-block">
            <pre><code>{`// components.json
{
  "registries": {
    "@dovah": "https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-{name}.json"
  }
}`}</code></pre>
          </div>
          <p>
            Then <code>pnpm dlx shadcn@latest add @dovah/quest-journal</code> — dependencies and base
            styles are pulled in automatically.
          </p>
        </div>
      </div>

      {/* ================= cta ================= */}
      <div style={{ textAlign: "center", marginTop: 54 }}>
        <DovahSeparator style={{ maxWidth: 320, margin: "0 auto 28px" }} />
        <DovahButton variant="solid" size="lg" asChild>
          <Link href="/components">Enter the Armoury</Link>
        </DovahButton>
      </div>
    </div>
  );
}
