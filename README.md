# DOVAH UI

A dark, monochrome Skyrim-flavoured UI kit for React — shadcn-style component registry.
Black backgrounds, clean even shapes, occasional Celtic knots at the edges. No gold, no runes.

## Install

```bash
pnpm dlx shadcn@latest add https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-button.json
```

Or add the whole kit as a registry alias in `components.json`:

```json
{
  "aliases": {
    "@dovah": "https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-{name}.json"
  }
}
```

then `pnpm dlx shadcn@latest add @dovah/button`.

## Features

- **41 components** — buttons, dialogs, stat bars, quest journal, compass, wait dial, loading screen and more
- **Monochrome theme** — `#000` background, grey ink, panel tones driven by a single window-alpha token (`--dov-window-alpha`)
- **Two grounds** — solid black or a background image, switchable from the docs shell
- **Window transparency** — a 0–70% opacity slider live-tunes every panel surface
- **Futura Condensed** — bundled via `next/font/local`

## Quick start

1. `pnpm install`
2. `pnpm dev` — docs site on `http://localhost:3000`
3. `pnpm exec node scripts/sync.mjs` — regenerate `public/r/*.json` from `registry/src`

## License

MIT