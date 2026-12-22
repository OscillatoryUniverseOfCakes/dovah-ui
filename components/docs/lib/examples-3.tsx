"use client";

import type { ReactNode } from "react";
import { DovahStatBar } from "@/components/dovah/stat-bar";
import { DovahAttributeCluster } from "@/components/dovah/attribute-cluster";
import { DovahCompass } from "@/components/dovah/compass";
import { DovahQuestJournal } from "@/components/dovah/quest-journal";
import { DovahSpellCard } from "@/components/dovah/spell-card";
import { DovahSettingsPanel } from "@/components/dovah/settings-panel";
import { DovahSettingsRow, DovahSettingsSectionTitle } from "@/components/dovah/settings-row";
import { DovahDialogue } from "@/components/dovah/dialogue";
import { DovahWaitDial } from "@/components/dovah/wait-dial";
import { DovahFavoritesRadial } from "@/components/dovah/favorites-radial";
import { DovahLoadingScreen } from "@/components/dovah/loading-screen";
import { DovahGameMessage, DovahGameMessageFeed } from "@/components/dovah/game-message";
import { DovahLevelUp } from "@/components/dovah/level-up";
import { DovahShoutWord } from "@/components/dovah/shout-word";
import { TamrielDate } from "@/components/dovah/calendar";
import { DovahSwitch } from "@/components/dovah/switch";
import { DovahSelect, DovahSelectContent, DovahSelectItem, DovahSelectTrigger } from "@/components/dovah/select";
import { DovahButton } from "@/components/dovah/button";
import { DovahKbd } from "@/components/dovah/kbd";
import { DovahSeparator } from "@/components/dovah/separator";

export const EXAMPLES_HUD: Record<string, ReactNode> = {
  /* ================= HUD & blocks ================= */
  "stat-bar": (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 440, maxWidth: "100%" }}>
      <DovahStatBar tone="health" value={37} max={100} label="Health" showValue />
      <DovahStatBar tone="magicka" value={84} max={120} label="Magicka" showValue size="lg" />
      <DovahStatBar tone="stamina" value={62} max={100} label="Stamina" showValue />
      <div style={{ display: "flex", gap: 26, alignItems: "flex-end" }}>
        <DovahStatBar tone="health" value={55} orientation="vertical" size="lg" label="HP" />
        <DovahStatBar tone="magicka" value={30} orientation="vertical" size="md" label="MP" lowAt={40} />
        <DovahStatBar tone="gold" value={80} orientation="vertical" size="md" label="Gold" />
        <DovahStatBar tone="health" value={12} label="Low" showValue />
      </div>
    </div>
  ),
  "attribute-cluster": (
    <DovahAttributeCluster
      health={{ value: 74, max: 110 }}
      magicka={{ value: 38, max: 90 }}
      stamina={{ value: 55, max: 100 }}
      level={45}
      gold={2380}
    />
  ),
  compass: (
    <div style={{ width: 560, maxWidth: "100%" }}>
      <DovahCompass
        heading={132}
        markers={[
          { bearing: 132, type: "dungeon", label: "Saarthal", active: true },
          { bearing: 205, type: "city", label: "Windhelm" },
          { bearing: 74, type: "location", label: "Shrine of Azura" },
          { bearing: 168, type: "quest", label: "Bandit camp" },
        ]}
      />
    </div>
  ),
  "quest-journal": (
    <DovahQuestJournal
      quests={[
        {
          id: "q1",
          title: "First Lessons",
          status: "active",
          tag: "College of Winterhold",
          description: "I've been allowed to join the College of Winterhold, and need to find Mirabelle Ervine for a tour of the grounds.",
          objectives: ["Report to Mirabelle Ervine", "Cast a Mage Light spell"],
        },
        {
          id: "q2",
          title: "The Golden Claw",
          status: "active",
          tag: "Bleak Falls Barrow",
          description: "Lucan Valerius wants his family heirloom back. The trail leads into Bleak Falls Barrow.",
          objectives: ["Find the Golden Claw", "Escape the barrow"],
        },
        { id: "q3", title: "Dragon Rising", status: "inactive", tag: "Main Quest" },
        { id: "q4", title: "Boethiah's Calling", status: "inactive" },
        { id: "q5", title: "A Chance Arrangement", status: "completed", tag: "Thieves Guild" },
        { id: "q6", title: "The Bindings of the Past", status: "hidden" },
      ]}
      date={new Date(2026, 11, 21, 7, 58)}
    />
  ),
  "spell-card": (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, width: "100%", maxWidth: 640 }}>
      <DovahSpellCard
        name="Fire Storm"
        school="destruction"
        level="Master"
        cost={997}
        description="A 125 point fiery explosion centred on the caster. Does more damage to closer targets."
      />
      <DovahSpellCard
        name="Healing Hands"
        school="restoration"
        level="Novice"
        cost={21}
        description="Heals the target 10 points per second while held. A gentle magic, best learnt young."
      />
      <DovahSpellCard
        name="Muffle"
        school="illusion"
        level="Apprentice"
        cost={83}
        description="The caster moves more quietly for 180 seconds."
      />
      <DovahSpellCard
        name="Transmute"
        school="alteration"
        level="Adept"
        cost={112}
        description="Transforms iron ore into silver ore, and silver into gold."
      />
    </div>
  ),
  "settings-row": (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 520, maxWidth: "100%" }}>
      <DovahSettingsSectionTitle>Item List</DovahSettingsSectionTitle>
      <DovahSettingsRow label="Font Size" value="Large" />
      <DovahSettingsRow label="Quantity Menu Min. Count" mark="ᛝ" value="6" />
      <DovahSettingsRow label="Disable Icon Colors" control={<DovahSwitch defaultChecked />} />
      <DovahSettingsSectionTitle>Active Effects HUD</DovahSettingsSectionTitle>
      <DovahSettingsRow label="Enabled" control={<DovahSwitch defaultChecked />} />
      <DovahSettingsRow label="Icon Size" value="Medium" />
      <DovahSettingsRow label="Minimum Time Left" value="180 s" hint="Effects shorter than this stay hidden." />
    </div>
  ),
  "settings-panel": (
    <DovahSettingsPanel
      style={{ maxWidth: 640, width: "100%" }}
      nav={[
        { id: "skyui", label: "Skyui", mark: "◆" },
        { id: "general", label: "General", mark: "◇" },
        { id: "controls", label: "Controls", mark: "·" },
        { id: "advanced", label: "Advanced", mark: "✧" },
      ]}
      sections={[
        {
          id: "general",
          title: "General",
          content: (
            <>
              <DovahSettingsSectionTitle>Item List</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Font Size" value="Large" />
              <DovahSettingsRow label="Quantity Menu Min. Count" value="6" />
              <DovahSettingsRow label="Disable Icon Colors" control={<DovahSwitch defaultChecked />} />
              <DovahSettingsSectionTitle>Favorites Menu</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Show Button Help" control={<DovahSwitch defaultChecked />} />
              <DovahSettingsRow label="Favorite Groups" value="Group 1" />
            </>
          ),
        },
        {
          id: "controls",
          title: "Controls",
          content: (
            <>
              <DovahSettingsSectionTitle>Mouse</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Sensitivity" value="0.84" />
              <DovahSettingsRow label="Invert Y Axis" control={<DovahSwitch />} />
              <DovahSettingsSectionTitle>Keyboard</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Forward" value="W" />
              <DovahSettingsRow label="Sprint" value="Alt" />
            </>
          ),
        },
        {
          id: "skyui",
          title: "Skyui",
          content: (
            <>
              <DovahSettingsSectionTitle>General</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Item List" value="Enabled" />
              <DovahSettingsRow label="Version" value="5.2 SE" />
            </>
          ),
        },
        {
          id: "advanced",
          title: "Advanced",
          content: (
            <>
              <DovahSettingsSectionTitle>Compatibility</DovahSettingsSectionTitle>
              <DovahSettingsRow label="Debug Mode" control={<DovahSwitch />} />
              <DovahSettingsRow label="Reserved Memory" value="512 MB" />
            </>
          ),
        },
      ]}
      footer={
        <>
          <DovahKbd>Enter</DovahKbd>
          <span style={{ fontFamily: "var(--dov-font-cond)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--dov-ink-faint)" }}>Select</span>
          <DovahKbd>R</DovahKbd>
          <span style={{ fontFamily: "var(--dov-font-cond)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--dov-ink-faint)" }}>Default</span>
          <DovahKbd>Tab</DovahKbd>
          <span style={{ fontFamily: "var(--dov-font-cond)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--dov-ink-faint)" }}>Back</span>
        </>
      }
    />
  ),
  dialogue: (
    <DovahDialogue
      name="Esbern"
      lines={[
        "You're the one from the legends.",
        "The Dragonborn... but you look surprised.",
        "Ha! The wheel turns. Come — the Blades have kept the shelves warm for you.",
      ]}
    />
  ),
  "wait-dial": (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <DovahWaitDial
        from={new Date(2026, 11, 21, 4, 4)}
        to={new Date(2026, 11, 21, 5, 4)}
        progress={38}
        subtitle="wait menu"
        slots={[
          { angle: 45, node: "☀︎", label: "Morning" },
          { angle: 180, node: "☾︎", label: "Midnight" },
        ]}
      />
      <TamrielDate date={new Date(2026, 11, 21, 4, 4)} />
    </div>
  ),
  "favorites-radial": (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <DovahFavoritesRadial
        items={[
          { key: "sword", label: "Steel Sword", glyph: "⚔", hotkey: "1" },
          { key: "bow", label: "Hunting Bow", glyph: "➶", hotkey: "2" },
          { key: "heal", label: "Healing", glyph: "✚", hotkey: "3" },
          { key: "fire", label: "Fireball", glyph: "☄", hotkey: "4" },
          { key: "ward", label: "Stoneflesh", glyph: "◈", hotkey: "5" },
          { key: "pot", label: "Potion", glyph: "❋", hotkey: "6" },
        ]}
      />
    </div>
  ),
  "loading-screen": (
    <div style={{ width: 560, maxWidth: "100%" }}>
      <DovahLoadingScreen
        title="Dovah"
        subtitle="the dragon-born"
        tip="Don't shoot the ice wraiths — they're the sky's teeth."
        progress={62}
      />
    </div>
  ),
  "game-message": (
    <div style={{ display: "flex", justifyContent: "flex-start", width: "100%" }}>
      <DovahGameMessageFeed
        messages={[
          { tone: "quest", title: "Quest Started", text: "The Golden Claw" },
          { tone: "gold", title: "Loot", text: "+ 47 gold, iron dagger" },
          { tone: "level", title: "Skill Raised", text: "Smithing (100)" },
          { tone: "danger", title: "Trap Sprung", text: "You lost 24 Health" },
        ]}
      />
    </div>
  ),
  "level-up": (
    <div style={{ width: 560, maxWidth: "100%" }}>
      <DovahLevelUp open={false} />
      <div style={{ textAlign: "center", paddingBottom: 14 }}>
        <DovahButton
          onClick={(e) => {
            const el = e.currentTarget.closest(".comp-stage")?.querySelector(".comp-stage__levelup");
            if (el instanceof HTMLElement) el.style.display = "flex";
          }}
        >
          Show Level Up
        </DovahButton>
      </div>
      <div className="comp-stage__levelup" style={{ display: "none", marginTop: -180 }}>
        <DovahLevelUp open autoDismiss={0} />
      </div>
    </div>
  ),
  "shout-word": (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "center", alignItems: "flex-end" }}>
      <DovahShoutWord word="Fus" meaning="Force" tone="frost" />
      <DovahShoutWord word="Ro" meaning="Balance" tone="fire" />
      <DovahShoutWord word="Dah" meaning="Push" tone="shock" size="lg" />
      <DovahShoutWord word="Yol" meaning="Fire" tone="gold" />
    </div>
  ),

  /* ================= utilities ================= */
  calendar: (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
      <TamrielDate date={new Date(2026, 11, 21, 7, 44)} />
      <TamrielDate date={new Date(2026, 4, 3, 21, 5)} />
      <TamrielDate date={new Date(201, 10, 18, 4, 4)} />
      <div style={{ fontSize: 12.5, color: "var(--dov-ink-dim)" }}>
        {`tamrielClock → ${new Date(2026, 11, 21, 4, 4).getHours().toString().padStart(2, "0")}:04 · weekday → Tirdas`}
      </div>
    </div>
  ),
};