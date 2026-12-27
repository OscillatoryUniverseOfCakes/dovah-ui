/**
 * Docs-side metadata for Dovah UI components. Grouping + short tagline for
 * the index grid; install/registry metadata lives in registry/catalog.mjs.
 */
export type ComponentGroup =
  | "basics"
  | "forms"
  | "overlays"
  | "hud"
  | "utilities";

export const GROUP_ORDER: { id: ComponentGroup; label: string }[] = [
  { id: "basics", label: "Basics" },
  { id: "forms", label: "Forms" },
  { id: "overlays", label: "Overlays & Menus" },
  { id: "hud", label: "HUD & Game Blocks" },
  { id: "utilities", label: "Utilities" },
];

export const GROUP_BY_NAME: Record<string, ComponentGroup> = {
  button: "basics",
  badge: "basics",
  card: "basics",
  input: "basics",
  textarea: "basics",
  label: "basics",
  separator: "basics",
  kbd: "basics",
  progress: "basics",
  skeleton: "basics",
  alert: "basics",
  table: "basics",
  "scroll-area": "basics",
  checkbox: "forms",
  switch: "forms",
  "radio-group": "forms",
  slider: "forms",
  select: "forms",
  tabs: "forms",
  accordion: "forms",
  dialog: "overlays",
  "dropdown-menu": "overlays",
  tooltip: "overlays",
  popover: "overlays",
  sheet: "overlays",
  "stat-bar": "hud",
  "attribute-cluster": "hud",
  compass: "hud",
  "quest-journal": "hud",
  "spell-card": "hud",
  "settings-panel": "hud",
  "settings-row": "hud",
  dialogue: "hud",
  "wait-dial": "hud",
  "favorites-radial": "hud",
  "loading-screen": "hud",
  "game-message": "hud",
  "level-up": "hud",
  "shout-word": "hud",
  calendar: "utilities",
};

export interface DovProp {
  name: string;
  type: string;
  default?: string;
  desc: string;
}

/** Props tables — included only where they earn their stone. */
export const PROPS: Record<string, DovProp[]> = {
  button: [
    { name: "variant", type: '"default" | "solid" | "steel" | "ghost" | "danger" | "outline"', default: '"default"', desc: "Visual style of the button." },
    { name: "size", type: '"sm" | "md" | "lg" | "icon"', default: '"md"', desc: "Button size." },
    { name: "asChild", type: "boolean", default: "false", desc: "Render as the child element (radix Slot)." },
  ],
  badge: [
    { name: "tone", type: '"gold" | "steel" | "health" | "magicka" | "stamina" | "muted" | "outline"', default: '"gold"', desc: "Badge colour tone." },
  ],
  card: [
    { name: "variant", type: '"default" | "filigree" | "inset"', default: '"default"', desc: "Frame treatment." },
  ],
  input: [
    { name: "mono", type: "boolean", default: "false", desc: "Monospace digits — weights, costs, gold." },
  ],
  textarea: [
    { name: "mono", type: "boolean", default: "false", desc: "Monospace text." },
  ],
  separator: [
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', desc: "Height in type steps: sm = cap-height of text, md = text line, lg = cap-height of a 2em heading. Sized in em, tracks the font." },
    { name: "variant", type: '"standard" | "inverted"', default: '"standard"', desc: '"standard" — knots at the outer edges, tails inward; "inverted" — two knots facing each other near the center, bars run outward to the edges.' },
    { name: "flipped", type: "boolean", default: "false", desc: "Flip the ornament vertically — the bar bands swap top/bottom (uses the L2/R2 knot halves)." },
    { name: "fade", type: "boolean", default: "false", desc: "Fade the bars out toward the outer edges (inverted variants) — the lines dissolve instead of ending at a hard cut." },
    { name: "midLength", type: "number", desc: "Compact mode: pins the mid bar run to this length (viewBox units, 100 = tile). Omit to stretch the separator to the parent width — grid col-span, w-full, flex row, block." },
  ],
  progress: [
    { name: "value", type: "number", default: "0", desc: "Progress 0..100." },
    { name: "tone", type: '"default" | "health" | "magicka" | "stamina" | "gold"', default: '"default"', desc: "Fill colour." },
    { name: "showValue", type: "boolean", default: "false", desc: "Show the percent in the track." },
    { name: "indeterminate", type: "boolean", default: "false", desc: "Indeterminate sweep." },
  ],
  alert: [
    { name: "tone", type: '"gold" | "danger" | "magicka" | "stamina" | "steel"', default: '"gold"', desc: "Accent colour." },
    { name: "mark", type: "string", desc: "Left mark glyph." },
    { name: "title", type: "string", desc: "Caps-lock banner title." },
  ],
  "stat-bar": [
    { name: "tone", type: '"health" | "magicka" | "stamina" | "gold" | "steel"', default: '"health"', desc: "Bar colour." },
    { name: "value", type: "number", desc: "Current value." },
    { name: "max", type: "number", default: "100", desc: "Maximum value." },
    { name: "label", type: "string", desc: "Caps label beside the bar." },
    { name: "showValue", type: "boolean", default: "false", desc: "Show value/max." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', desc: "Bar height." },
    { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', desc: "Bar direction." },
    { name: "icon", type: "ReactNode", desc: "Glyph beside the bar." },
    { name: "lowAt", type: "number", default: "25", desc: "Pulse below this percent (0 disables)." },
  ],
  compass: [
    { name: "heading", type: "number", default: "0", desc: "Current heading, degrees." },
    { name: "markers", type: "DovahCompassMarker[]", desc: "{ bearing, type, label, active } markers." },
  ],
  "quest-journal": [
    { name: "quests", type: "DovahQuest[]", desc: "Quests: id, title, status, tag, description, objectives." },
    { name: "activeId", type: "string", desc: "Initially selected quest." },
    { name: "date", type: "Date", default: "new Date()", desc: "Footer Tamrielic date." },
  ],
  "spell-card": [
    { name: "name", type: "string", desc: "Spell name." },
    { name: "description", type: "string", desc: "Incantation text." },
    { name: "school", type: '"destruction" | "restoration" | "illusion" | "alteration" | "conjuration"', desc: "School glyph." },
    { name: "level", type: "string", default: '"Novice"', desc: "Skill tier badge." },
    { name: "cost", type: "number", desc: "Magicka cost." },
  ],
  "settings-row": [
    { name: "label", type: "string", desc: "Row label." },
    { name: "mark", type: "string", desc: "Glyph before the label." },
    { name: "hint", type: "string", desc: "Helper line under the label." },
    { name: "control", type: "ReactNode", desc: "Right-side control." },
    { name: "value", type: "ReactNode", desc: "Value text before the control." },
  ],
  dialogue: [
    { name: "name", type: "string", desc: "Speaker name." },
    { name: "lines", type: "string[]", desc: "Lines; click to advance." },
    { name: "dismissOnEnd", type: "boolean", default: "true", desc: "Fade out after the last line." },
  ],
  "wait-dial": [
    { name: "from", type: "Date", desc: "Waiting starts at." },
    { name: "to", type: "Date", desc: "Waiting ends at." },
    { name: "progress", type: "number", default: "0", desc: "Ring fill 0..100." },
    { name: "subtitle", type: "string", desc: "Small caption under the date." },
  ],
  "favorites-radial": [
    { name: "items", type: "DovahFavoritesItem[]", desc: "{ key, label, glyph, hotkey } ring items." },
    { name: "radius", type: "number", default: "130", desc: "Ring radius in px." },
    { name: "onSelect", type: "(item) => void", desc: "Item picked." },
  ],
  "loading-screen": [
    { name: "title", type: "string", default: '"Dovah"', desc: "Engraved title." },
    { name: "subtitle", type: "string", desc: "Small caption under the title." },
    { name: "tip", type: "string", desc: "Loading tip near the bottom." },
    { name: "progress", type: "number", desc: "Progress bar value." },
  ],
  "game-message": [
    { name: "tone", type: '"quest" | "level" | "common" | "danger" | "gold"', default: '"quest"', desc: "Message accent." },
    { name: "title", type: "string", desc: "Caps title." },
    { name: "text", type: "string", desc: "Body text." },
    { name: "autoDismiss", type: "number", default: "0", desc: "Hide after ms." },
  ],
  "level-up": [
    { name: "open", type: "boolean", default: "false", desc: "Show the flash." },
    { name: "autoDismiss", type: "number", default: "3200", desc: "Auto-hide after ms." },
  ],
  "shout-word": [
    { name: "word", type: "string", desc: "The word, e.g. FUS." },
    { name: "meaning", type: "string", desc: "Translation line." },
    { name: "tone", type: '"frost" | "fire" | "shock" | "gold" | "void"', default: '"gold"', desc: "Glow colour." },
  ],
  calendar: [
    { name: "date", type: "Date", desc: "Date to format." },
    { name: "era", type: "number", default: "201", desc: "Fourth Era year." },
  ],
};