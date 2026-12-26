/**
 * Dovah UI component catalog — single source of truth for registry
 * metadata: npm dependencies and registry (base) dependencies per
 * component. Shape:
 *   { name, description?, deps?: string[], registryDeps?: string[] }
 * `dovah-base` is always pulled in automatically by the sync script.
 */
export const catalog = [
  {
    name: "button",
    description:
      "Engraved stone buttons — four variants, three sizes, icon support.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "badge",
    description: "Caps-lock status chips: steel, health, magicka, stamina.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "card",
    description:
      "Stone panels with filigree frame: header, title, description, content, footer.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "input",
    description: "Engraved text fields with monospace number mode.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "textarea",
    description: "Engraved multi-line fields — scrolls, journals, letters.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "label",
    description: "Condensed caps label with an optional glyph mark.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "separator",
    description: "Ornate divider: knot terminals with stretchable mid bars.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "kbd",
    description: "Key-hint chips: [ENTER], [M] — the Skyrim footer language.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "progress",
    description: "Thin engraved progress track in any tone.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "skeleton",
    description: "Stone-shimmer placeholders for loading content.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "alert",
    description: "Banners — warning scrolls, errors and quest notices.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "table",
    description: "Journal-style tables: caps header, hover rows, mono numbers.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "scroll-area",
    description: "Thin engraved scrollbars for overflowing panels.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "dialog",
    description: "Modal over a darkened world: title, body, footer hints.",
    deps: ["@radix-ui/react-dialog"],
    registryDeps: [],
  },
  {
    name: "dropdown-menu",
    description: "Stone list menus with shortcuts.",
    deps: ["@radix-ui/react-dropdown-menu"],
    registryDeps: [],
  },
  {
    name: "tooltip",
    description: "Hover hints in a dark engraved panel.",
    deps: ["@radix-ui/react-tooltip"],
    registryDeps: [],
  },
  {
    name: "popover",
    description: "Lightweight floating panels.",
    deps: ["@radix-ui/react-popover"],
    registryDeps: [],
  },
  {
    name: "select",
    description: "SkyUI-style list selects: trigger chip and list panel.",
    deps: ["@radix-ui/react-select"],
    registryDeps: [],
  },
  {
    name: "tabs",
    description: "Stone tab bar with engraved active state.",
    deps: ["@radix-ui/react-tabs"],
    registryDeps: [],
  },
  {
    name: "accordion",
    description: "Collapsible journal sections.",
    deps: ["@radix-ui/react-accordion"],
    registryDeps: [],
  },
  {
    name: "checkbox",
    description: "Flourished quest-mark checkboxes.",
    deps: ["@radix-ui/react-checkbox"],
    registryDeps: [],
  },
  {
    name: "switch",
    description: "Toggle levers with an engraved knob.",
    deps: ["@radix-ui/react-switch"],
    registryDeps: [],
  },
  {
    name: "radio-group",
    description: "Circle-seal radio options.",
    deps: ["@radix-ui/react-radio-group"],
    registryDeps: [],
  },
  {
    name: "slider",
    description: "Knob sliders.",
    deps: ["@radix-ui/react-slider"],
    registryDeps: [],
  },
  {
    name: "sheet",
    description: "Side panels — inventory and journal drawers.",
    deps: ["@radix-ui/react-dialog"],
    registryDeps: [],
  },
  {
    name: "stat-bar",
    description: "Health / Magicka / Stamina bars with sheen and grooves.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "attribute-cluster",
    description: "The HUD cluster: three bars and a level seal.",
    deps: [],
    registryDeps: ["dovah-stat-bar"],
  },
  {
    name: "compass",
    description: "The horizon compass with quest markers.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "quest-journal",
    description: "Two-pane journal: quest list, detail, objectives, date.",
    deps: ["@radix-ui/react-scroll-area"],
    registryDeps: ["dovah-checkbox", "dovah-kbd", "dovah-separator", "dovah-badge"],
  },
  {
    name: "spell-card",
    description: "Spell book cards: school, description, cost.",
    deps: [],
    registryDeps: ["dovah-badge"],
  },
  {
    name: "settings-panel",
    description: "SkyUI-style settings: sidebar, sections, rows, value chips.",
    deps: [],
    registryDeps: ["dovah-settings-row"],
  },
  {
    name: "settings-row",
    description: "One settings row: label, control, value, hint.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "dialogue",
    description: "Bottom dialogue box with speaker and lines.",
    deps: [],
    registryDeps: ["dovah-kbd"],
  },
  {
    name: "wait-dial",
    description: "Radial wait dial: ring progress, Tamrielic time and date.",
    deps: [],
    registryDeps: ["dovah-calendar"],
  },
  {
    name: "favorites-radial",
    description: "Skyrim favorites wheel: items on a ring, hotkey chips.",
    deps: [],
    registryDeps: ["dovah-kbd"],
  },
  {
    name: "loading-screen",
    description: "Full-screen loading: rotating tick ring and a loading tip.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "game-message",
    description: "Quest-updated notifications and the HUD message feed.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "level-up",
    description: "LEVEL UP — the flash overlay with radiating rays.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "shout-word",
    description: "Thu'um words: display lettering with soft shadow subtitles.",
    deps: [],
    registryDeps: [],
  },
  {
    name: "calendar",
    description: "Tamrielic calendar: formatTamrielDate() + <TamrielDate/>.",
    deps: [],
    registryDeps: [],
  },
];