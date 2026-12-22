/**
 * Hand-curated usage snippets for components whose live examples live in
 * examples-2.tsx / examples-3.tsx as plain ReactNode. Kept as data so the
 * example stays renderable while the code stays honest.
 */
export const SNIPPETS: Record<string, string> = {
  checkbox: `<DovahQuestCheck label="Report to Mirabelle Ervine" defaultChecked />
<DovahQuestCheck label="Cast a Mage Light spell" />`,
  switch: `<DovahSwitchRow label="HUD enabled" defaultChecked />
<DovahSwitchRow label="Subtitles" />`,
  "radio-group": `<DovahRadioGroup defaultValue="warrior">
  <DovahRadioRow value="warrior">Warrior</DovahRadioRow>
  <DovahRadioRow value="mage">Mage</DovahRadioRow>
</DovahRadioGroup>`,
  slider: `<DovahSlider defaultValue={[64]} max={100} step={1} />`,
  select: `<DovahSelect defaultValue="steel">
  <DovahSelectTrigger aria-label="Material" />
  <DovahSelectContent>
    <DovahSelectItem value="iron">Iron</DovahSelectItem>
    <DovahSelectItem value="steel">Steel</DovahSelectItem>
    <DovahSelectItem value="ebony">Ebony</DovahSelectItem>
  </DovahSelectContent>
</DovahSelect>`,
  tabs: `<DovahTabs defaultValue="quests">
  <DovahTabsList>
    <DovahTabsTrigger value="quests">Quests</DovahTabsTrigger>
    <DovahTabsTrigger value="stats">General Stats</DovahTabsTrigger>
  </DovahTabsList>
  <DovahTabsContent value="quests">…</DovahTabsContent>
</DovahTabs>`,
  accordion: `<DovahAccordion type="single" collapsible>
  <DovahAccordionItem value="tomes">
    <DovahAccordionTrigger>Arcane Tomes</DovahAccordionTrigger>
    <DovahAccordionContent>Three master-level tomes.</DovahAccordionContent>
  </DovahAccordionItem>
</DovahAccordion>`,
  dialog: `<DovahDialog>
  <DovahDialogTrigger asChild>
    <DovahButton variant="gold">Read the Letter</DovahButton>
  </DovahDialogTrigger>
  <DovahDialogContent>
    <DovahDialogHeader>
      <DovahDialogTitle>Letter from the Jarl</DovahDialogTitle>
      <DovahDialogDescription>Delivered by a courier at dawn.</DovahDialogDescription>
    </DovahDialogHeader>
    <div className="dov-dialog__body">{/* body */}</div>
    <DovahDialogFooter>
      <DovahDialogClose asChild>
        <DovahButton variant="ghost" size="sm">Close</DovahButton>
      </DovahDialogClose>
    </DovahDialogFooter>
  </DovahDialogContent>
</DovahDialog>`,
  "dropdown-menu": `<DovahDropdown>
  <DovahDropdownTrigger asChild>
    <DovahButton>Weapons ▾</DovahButton>
  </DovahDropdownTrigger>
  <DovahDropdownContent>
    <DovahDropdownLabel>One-handed</DovahDropdownLabel>
    <DovahDropdownItem>Iron Sword<DovahDropdownShortcut>1</DovahDropdownShortcut></DovahDropdownItem>
    <DovahDropdownSeparator />
    <DovahDropdownItem disabled>Ebony Battleaxe (cursed)</DovahDropdownItem>
  </DovahDropdownContent>
</DovahDropdown>`,
  tooltip: `<DovahTooltipProvider>
  <DovahTooltip>
    <DovahTooltipTrigger asChild>
      <DovahButton>Hover Me</DovahButton>
    </DovahTooltipTrigger>
    <DovahTooltipContent>Health regenerates slowly.</DovahTooltipContent>
  </DovahTooltip>
</DovahTooltipProvider>`,
  popover: `<DovahPopover>
  <DovahPopoverTrigger asChild>
    <DovahButton variant="outline">Search the Corpse</DovahButton>
  </DovahPopoverTrigger>
  <DovahPopoverContent side="top">
    3 Septims, a lockpick, and a half-eaten sweetroll.
  </DovahPopoverContent>
</DovahPopover>`,
  sheet: `<DovahSheet>
  <DovahSheetTrigger asChild>
    <DovahButton>Open Inventory</DovahButton>
  </DovahSheetTrigger>
  <DovahSheetContent side="right">
    <DovahSheetHeader>
      <DovahSheetTitle>Inventory</DovahSheetTitle>
      <DovahSheetDescription>Carrying 74 / 300</DovahSheetDescription>
    </DovahSheetHeader>
    <DovahSheetBody>{/* items */}</DovahSheetBody>
  </DovahSheetContent>
</DovahSheet>`,
  "stat-bar": `<DovahStatBar tone="health" value={37} max={100} label="Health" showValue />
<DovahStatBar tone="magicka" value={84} max={120} label="Magicka" size="lg" />
<DovahStatBar tone="steel" value={80} orientation="vertical" label="Gold" />`,
  "attribute-cluster": `<DovahAttributeCluster
  health={{ value: 74, max: 110 }}
  magicka={{ value: 38, max: 90 }}
  stamina={{ value: 55, max: 100 }}
  level={45}
  gold={2380}
/>`,
  compass: `<DovahCompass
  heading={132}
  markers={[
    { bearing: 132, type: "dungeon", label: "Saarthal", active: true },
    { bearing: 205, type: "city", label: "Windhelm" },
    { bearing: 168, type: "quest", label: "Bandit camp" },
  ]}
/>`,
  "quest-journal": `<DovahQuestJournal
  quests={[
    {
      id: "q1",
      title: "First Lessons",
      status: "active",
      tag: "College of Winterhold",
      description: "I've been allowed to join the College…",
      objectives: ["Report to Mirabelle Ervine", "Cast a Mage Light spell"],
    },
    { id: "q3", title: "Dragon Rising", status: "inactive" },
  ]}
/>`,
  "spell-card": `<DovahSpellCard
  name="Fire Storm"
  school="destruction"
  level="Master"
  cost={997}
  description="A 125 point fiery explosion centred on the caster."
/>`,
  "settings-row": `<DovahSettingsSectionTitle>Item List</DovahSettingsSectionTitle>
<DovahSettingsRow label="Font Size" value="Large" />
<DovahSettingsRow label="Disable Icon Colors" control={<DovahSwitch defaultChecked />} />
<DovahSettingsRow label="Minimum Time Left" value="180 s" hint="Effects shorter than this stay hidden." />`,
  "settings-panel": `<DovahSettingsPanel
  nav={[
    { id: "skyui", label: "Skyui", mark: "◆" },
    { id: "general", label: "General" },
  ]}
  sections={[
    {
      id: "general",
      title: "General",
      content: (
        <>
          <DovahSettingsSectionTitle>Item List</DovahSettingsSectionTitle>
          <DovahSettingsRow label="Font Size" value="Large" />
          <DovahSettingsRow label="Enabled" control={<DovahSwitch />} />
        </>
      ),
    },
  ]}
  footer={
    <>
      <DovahKbd>Enter</DovahKbd> Select
    </>
  }
/>`,
  dialogue: `<DovahDialogue
  name="Esbern"
  lines={["You're the one from the legends.", "The Dragonborn…"]}
/>`,
  "wait-dial": `<DovahWaitDial
  from={new Date(2026, 11, 21, 4, 4)}
  to={new Date(2026, 11, 21, 5, 4)}
  progress={38}
  subtitle="wait menu"
  slots={[{ angle: 45, node: "☀", label: "Morning" }]}
/>`,
  "favorites-radial": `<DovahFavoritesRadial
  items={[
    { key: "sword", label: "Steel Sword", glyph: "⚔", hotkey: "1" },
    { key: "heal", label: "Healing", glyph: "✚", hotkey: "3" },
    { key: "fire", label: "Fireball", glyph: "☄", hotkey: "4" },
  ]}
/>`,
  "loading-screen": `<DovahLoadingScreen
  title="Dovah"
  subtitle="the dragon-born"
  tip="Don't shoot the ice wraiths — they're the sky's teeth."
  progress={62}
/>`,
  "game-message": `<DovahGameMessage tone="quest" title="Quest Started" text="The Golden Claw" />

<DovahGameMessageFeed
  messages={[
    { tone: "quest", title: "Quest Started", text: "The Golden Claw" },
    { tone: "gold", title: "Loot", text: "+ 47 gold, iron dagger" },
    { tone: "danger", title: "Trap Sprung", text: "You lost 24 Health" },
  ]}
/>`,
  "level-up": `<DovahLevelUp open autoDismiss={3200} onClose={() => setLeveling(false)} />`,
  "shout-word": `<DovahShoutWord word="Fus" meaning="Force" tone="frost" />
<DovahShoutWord word="Yol" meaning="Fire" tone="gold" size="lg" />`,
  calendar: `formatTamrielDate(new Date()); // "Tirdas, 7:44 AM, 19th of Last Seed, 4E 201"

<TamrielDate date={new Date()} />`,
};

/** Exported symbols per component — drives the "import" line in the docs. */
export const EXPORTS: Record<string, string> = {
  button: "DovahButton",
  badge: "DovahBadge",
  card: "DovahCard, DovahCardHeader, DovahCardTitle, DovahCardDescription, DovahCardContent, DovahCardFooter",
  input: "DovahInput",
  textarea: "DovahTextarea",
  label: "DovahLabel",
  separator: "DovahSeparator",
  kbd: "DovahKbd",
  progress: "DovahProgress",
  skeleton: "DovahSkeleton",
  alert: "DovahAlert",
  table: "DovahTable, DovahTableHeader, DovahTableBody, DovahTableRow, DovahTableHead, DovahTableCell, DovahTableCaption",
  "scroll-area": "DovahScrollArea",
  dialog: "DovahDialog, DovahDialogTrigger, DovahDialogContent, DovahDialogHeader, DovahDialogTitle, DovahDialogDescription, DovahDialogFooter, DovahDialogClose",
  "dropdown-menu": "DovahDropdown, DovahDropdownTrigger, DovahDropdownContent, DovahDropdownItem, DovahDropdownLabel, DovahDropdownSeparator, DovahDropdownShortcut",
  tooltip: "DovahTooltipProvider, DovahTooltip, DovahTooltipTrigger, DovahTooltipContent",
  popover: "DovahPopover, DovahPopoverTrigger, DovahPopoverContent, DovahPopoverClose",
  select: "DovahSelect, DovahSelectTrigger, DovahSelectContent, DovahSelectItem, DovahSelectLabel, DovahSelectGroup, DovahSelectValue",
  tabs: "DovahTabs, DovahTabsList, DovahTabsTrigger, DovahTabsContent",
  accordion: "DovahAccordion, DovahAccordionItem, DovahAccordionTrigger, DovahAccordionContent, DovahAccordionSection",
  checkbox: "DovahCheckbox, DovahQuestCheck",
  switch: "DovahSwitch, DovahSwitchRow",
  "radio-group": "DovahRadioGroup, DovahRadioItem, DovahRadioRow",
  slider: "DovahSlider, DovahSliderWithValue",
  sheet: "DovahSheet, DovahSheetTrigger, DovahSheetContent, DovahSheetHeader, DovahSheetTitle, DovahSheetDescription, DovahSheetBody, DovahSheetFooter, DovahSheetClose",
  "stat-bar": "DovahStatBar",
  "attribute-cluster": "DovahAttributeCluster",
  compass: "DovahCompass",
  "quest-journal": "DovahQuestJournal",
  "spell-card": "DovahSpellCard",
  "settings-panel": "DovahSettingsPanel",
  "settings-row": "DovahSettingsRow, DovahSettingsSectionTitle",
  dialogue: "DovahDialogue",
  "wait-dial": "DovahWaitDial",
  "favorites-radial": "DovahFavoritesRadial",
  "loading-screen": "DovahLoadingScreen",
  "game-message": "DovahGameMessage, DovahGameMessageFeed",
  "level-up": "DovahLevelUp",
  "shout-word": "DovahShoutWord",
  calendar: "formatTamrielDate, TamrielDate, tamrielWeekday, tamrielMonth, tamrielClock",
};