"use client";

import type { ReactNode } from "react";
import { DovahCheckbox, DovahQuestCheck } from "@/components/dovah/checkbox";
import { DovahSwitch, DovahSwitchRow } from "@/components/dovah/switch";
import { DovahRadioGroup, DovahRadioItem, DovahRadioRow } from "@/components/dovah/radio-group";
import { DovahSlider } from "@/components/dovah/slider";
import { DovahSelect, DovahSelectContent, DovahSelectItem, DovahSelectTrigger } from "@/components/dovah/select";
import { DovahTabs, DovahTabsContent, DovahTabsList, DovahTabsTrigger } from "@/components/dovah/tabs";
import { DovahAccordion, DovahAccordionContent, DovahAccordionItem, DovahAccordionTrigger } from "@/components/dovah/accordion";
import { DovahDialog, DovahDialogClose, DovahDialogContent, DovahDialogDescription, DovahDialogFooter, DovahDialogHeader, DovahDialogTitle, DovahDialogTrigger } from "@/components/dovah/dialog";
import { DovahDropdown, DovahDropdownContent, DovahDropdownItem, DovahDropdownLabel, DovahDropdownSeparator, DovahDropdownShortcut, DovahDropdownTrigger } from "@/components/dovah/dropdown-menu";
import { DovahTooltip, DovahTooltipContent, DovahTooltipProvider, DovahTooltipTrigger } from "@/components/dovah/tooltip";
import { DovahPopover, DovahPopoverContent, DovahPopoverTrigger } from "@/components/dovah/popover";
import { DovahSheet, DovahSheetBody, DovahSheetContent, DovahSheetDescription, DovahSheetHeader, DovahSheetTitle, DovahSheetTrigger } from "@/components/dovah/sheet";
import { DovahButton } from "@/components/dovah/button";
import { DovahKbd } from "@/components/dovah/kbd";

export const EXAMPLES_FORMS: Record<string, ReactNode> = {
  /* ================= forms ================= */
  checkbox: (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DovahQuestCheck label="Report to Mirabelle Ervine" defaultChecked />
      <DovahQuestCheck label="Cast a Mage Light spell" />
      <DovahQuestCheck label="Deliver the letter to Farengar" />
      <DovahCheckbox disabled aria-label="Locked" />
    </div>
  ),
  switch: (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <DovahSwitchRow label="HUD enabled" defaultChecked />
      <DovahSwitchRow label="Show quest markers" defaultChecked />
      <DovahSwitchRow label="Subtitles" />
      <DovahSwitch aria-label="Locked toggle" disabled />
    </div>
  ),
  "radio-group": (
    <DovahRadioGroup defaultValue="warrior" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DovahRadioRow id="c-warrior" value="warrior">Warrior</DovahRadioRow>
      <DovahRadioRow id="c-mage" value="mage">Mage</DovahRadioRow>
      <DovahRadioRow id="c-thief" value="thief">Thief</DovahRadioRow>
    </DovahRadioGroup>
  ),
  slider: (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 360, maxWidth: "100%" }}>
      <div>
        <div style={{ fontSize: 12, color: "var(--dov-ink-dim)", marginBottom: 8 }}>Music</div>
        <DovahSlider defaultValue={[64]} max={100} step={1} />
      </div>
      <div>
        <div style={{ fontSize: 12, color: "var(--dov-ink-dim)", marginBottom: 8 }}>Difficulty</div>
        <DovahSlider defaultValue={[30]} max={100} step={5} />
      </div>
      <DovahSlider defaultValue={[20]} max={100} disabled aria-label="Locked" />
    </div>
  ),
  select: (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
      <DovahSelect defaultValue="iron">
        <DovahSelectTrigger aria-label="Material" style={{ width: 180 }} />
        <DovahSelectContent>
          <DovahSelectItem value="iron">Iron</DovahSelectItem>
          <DovahSelectItem value="steel">Steel</DovahSelectItem>
          <DovahSelectItem value="ebony">Ebony</DovahSelectItem>
          <DovahSelectItem value="daedric">Daedric</DovahSelectItem>
        </DovahSelectContent>
      </DovahSelect>
      <DovahSelect defaultValue="novice">
        <DovahSelectTrigger aria-label="Skill" style={{ width: 180 }} />
        <DovahSelectContent>
          <DovahSelectItem value="novice">Novice</DovahSelectItem>
          <DovahSelectItem value="apprentice">Apprentice</DovahSelectItem>
          <DovahSelectItem value="adept">Adept</DovahSelectItem>
          <DovahSelectItem value="master">Master</DovahSelectItem>
        </DovahSelectContent>
      </DovahSelect>
    </div>
  ),
  tabs: (
    <DovahTabs defaultValue="quests" style={{ width: 460, maxWidth: "100%" }}>
      <DovahTabsList>
        <DovahTabsTrigger value="quests">Quests</DovahTabsTrigger>
        <DovahTabsTrigger value="stats">General Stats</DovahTabsTrigger>
        <DovahTabsTrigger value="system">System</DovahTabsTrigger>
      </DovahTabsList>
      <DovahTabsContent value="quests" style={{ fontSize: 13.5, color: "var(--dov-ink-dim)" }}>
        The journal of a Dragonborn.
      </DovahTabsContent>
      <DovahTabsContent value="stats" style={{ fontSize: 13.5, color: "var(--dov-ink-dim)" }}>
        Level 45. One-handed 87, Smithing 100.
      </DovahTabsContent>
      <DovahTabsContent value="system" style={{ fontSize: 13.5, color: "var(--dov-ink-dim)" }}>
        Save, load, quit.
      </DovahTabsContent>
    </DovahTabs>
  ),
  accordion: (
    <DovahAccordion type="single" collapsible style={{ width: 420, maxWidth: "100%" }}>
      <DovahAccordionItem value="tomes">
        <DovahAccordionTrigger>Arcane Tomes</DovahAccordionTrigger>
        <DovahAccordionContent>Three master-level tomes, donated to the library by the Arch-Mage.</DovahAccordionContent>
      </DovahAccordionItem>
      <DovahAccordionItem value="ingredients">
        <DovahAccordionTrigger>Ingredients</DovahAccordionTrigger>
        <DovahAccordionContent>Nightshade, frost salts and a suspiciously warm butterfly wing.</DovahAccordionContent>
      </DovahAccordionItem>
      <DovahAccordionItem value="notes">
        <DovahAccordionTrigger>Notes</DovahAccordionTrigger>
        <DovahAccordionContent>Remind: pay the Jarl his taxes. Or don't. It's 4E 201.</DovahAccordionContent>
      </DovahAccordionItem>
    </DovahAccordion>
  ),

  /* ================= overlays ================= */
  dialog: (
    <DovahDialog>
      <DovahDialogTrigger asChild>
        <DovahButton variant="gold">Read the Letter</DovahButton>
      </DovahDialogTrigger>
      <DovahDialogContent>
        <DovahDialogHeader>
          <DovahDialogTitle>Letter from the Jarl</DovahDialogTitle>
          <DovahDialogDescription>Delivered by a courier at dawn.</DovahDialogDescription>
        </DovahDialogHeader>
        <div className="dov-dialog__body">
          <p style={{ margin: "0 0 10px" }}>
            &quot;The Pale Pass is closed by snow again. I leave the sword with you — it sings in the cold.&quot;
          </p>
          <p style={{ margin: 0, fontStyle: "italic", color: "var(--dov-ink-dim)" }}>— Jarl Ballin&apos;s seal, in wax the colour of dried blood.</p>
        </div>
        <DovahDialogFooter>
          <DovahDialogClose asChild>
            <DovahButton variant="ghost" size="sm">Close</DovahButton>
          </DovahDialogClose>
          <DovahButton variant="gold" size="sm">Keep the Sword</DovahButton>
        </DovahDialogFooter>
      </DovahDialogContent>
    </DovahDialog>
  ),
  "dropdown-menu": (
    <DovahDropdown>
      <DovahDropdownTrigger asChild>
        <DovahButton>Weapons <span aria-hidden>▾</span></DovahButton>
      </DovahDropdownTrigger>
      <DovahDropdownContent>
        <DovahDropdownLabel>One-handed</DovahDropdownLabel>
        <DovahDropdownItem>Iron Sword<DovahDropdownShortcut>1</DovahDropdownShortcut></DovahDropdownItem>
        <DovahDropdownItem>Steel Mace<DovahDropdownShortcut>2</DovahDropdownShortcut></DovahDropdownItem>
        <DovahDropdownSeparator />
        <DovahDropdownLabel>Two-handed</DovahDropdownLabel>
        <DovahDropdownItem>Skyforge Greatsword<DovahDropdownShortcut>3</DovahDropdownShortcut></DovahDropdownItem>
        <DovahDropdownItem disabled>Ebony Battleaxe (cursed)</DovahDropdownItem>
      </DovahDropdownContent>
    </DovahDropdown>
  ),
  tooltip: (
    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
      <DovahTooltipProvider>
        <DovahTooltip>
          <DovahTooltipTrigger asChild>
            <DovahButton>Hover Me</DovahButton>
          </DovahTooltipTrigger>
          <DovahTooltipContent>Health regenerates slowly.</DovahTooltipContent>
        </DovahTooltip>
      </DovahTooltipProvider>
      <DovahTooltipProvider>
        <DovahTooltip>
          <DovahTooltipTrigger asChild>
            <DovahButton variant="ghost">◆</DovahButton>
          </DovahTooltipTrigger>
          <DovahTooltipContent>FUS — Force.</DovahTooltipContent>
        </DovahTooltip>
      </DovahTooltipProvider>
    </div>
  ),
  popover: (
    <DovahPopover>
      <DovahPopoverTrigger asChild>
        <DovahButton variant="outline">Search the Corpse</DovahButton>
      </DovahPopoverTrigger>
      <DovahPopoverContent side="top" className="dov-pop--sm">
        <div style={{ fontSize: 13, color: "var(--dov-ink-dim)" }}>
          3 Septims, a lockpick, and a half-eaten sweetroll.
        </div>
      </DovahPopoverContent>
    </DovahPopover>
  ),
  sheet: (
    <DovahSheet>
      <DovahSheetTrigger asChild>
        <DovahButton>Open Inventory</DovahButton>
      </DovahSheetTrigger>
      <DovahSheetContent side="right">
        <DovahSheetHeader>
          <DovahSheetTitle>Inventory</DovahSheetTitle>
          <DovahSheetDescription>Carrying 74 / 300 — Encumbered</DovahSheetDescription>
        </DovahSheetHeader>
        <DovahSheetBody>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5, color: "var(--dov-ink-dim)" }}>
            {["Iron Sword", "Leather Armor", "Amulet of Talos", "Lockpick ×14", "Sweetroll ×1"].map((i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--dov-line-soft)", paddingBottom: 6 }}>
                <span>{i}</span>
                <span className="dov-rune" style={{ color: "var(--dov-ink-faint)" }}>▸</span>
              </div>
            ))}
          </div>
        </DovahSheetBody>
      </DovahSheetContent>
    </DovahSheet>
  ),
};