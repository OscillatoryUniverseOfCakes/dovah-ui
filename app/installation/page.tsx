import Link from "next/link";
import { CopyButton } from "@/components/docs/copy-button";

export const metadata = { title: "Installation — Dovah UI" };

const ONE = `pnpm dlx shadcn@latest add https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-progress.json`;
const ALL = `pnpm dlx shadcn@latest add https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-all.json`;
const ALIAS = `// components.json
{
  "registries": {
    "@dovah": "https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-{name}.json"
  }
}`;
const SCRATCH = `npx create-next-app@latest my-app
cd my-app
npx shadcn@latest init`;
const WRAP = `import { DovahShell } from "@/components/dovah/shell";
import { DovahStatBar } from "@/components/dovah/stat-bar";

export default function Page() {
  return (
    <DovahShell defaultBackground="image" defaultWindowOpacity={35}>
      {/* "black" | "image" — window opacity 0–70 */}
      <DovahStatBar tone="health" value={74} max={110} label="Health" showValue />
    </DovahShell>
  );
}`;
const VITE_HTML = `<!-- index.html -->
<!-- Self-host the three Futura Condensed TTFs shipped with dovah-base
     (assets/fonts): Bold, Medium, Light. Point @font-face at them. -->`;
const VITE_CSS = `/* src/index.css */
:root {
  --dov-font-display: "Futura Condensed", sans-serif;
  --dov-font-cond: "Futura Condensed", sans-serif;
  --dov-font-serif: "Futura Condensed", sans-serif;
}

/* components/dovah/fonts.ts */
export const dovFontVariables = "";`;
const VITE_FONTS = `/* components/dovah/fonts.ts */
export const dovFontVariables = "";`;
const MANUAL = [
  "shell.tsx",
  "settings.tsx",
  "styles.css",
  "fonts.ts",
  "utils.ts",
  "alert/index.tsx + styles.css",
  "…",
];

export default function InstallationPage() {
  return (
    <div className="docs-wrap docs-prose">
      <h1>Installation</h1>
      <p className="docs-lead">
        Dovah UI is a shadcn registry — the CLI copies the source into{" "}
        <code>components/dovah</code>, so you own every line. Styles are scoped to{" "}
        <code>.dov-shell</code> and stay out of the way of the rest of your app.
      </p>

      <h2>Quick start</h2>
      <p>
        Install any single component — it pulls in the Dovah base and that component&apos;s CSS
        automatically:
      </p>
      <div className="install-block">
        <pre><code>{ONE}</code></pre>
        <CopyButton text={ONE} />
      </div>
      <p>Or everything at once:</p>
      <div className="install-block">
        <pre><code>{ALL}</code></pre>
        <CopyButton text={ALL} />
      </div>

      <h2>The @dovah alias</h2>
      <p>
        Register the registry once in <code>components.json</code> to use short names like{" "}
        <code>add @dovah/quest-journal</code>:
      </p>
      <pre><code>{ALIAS}</code></pre>

      <h2>Starting from scratch</h2>
      <p>Need a fresh Next.js + shadcn app first? Initialize one, then run either command above:</p>
      <pre><code>{SCRATCH}</code></pre>

      <h2>Wrap in DovahShell</h2>
      <p>
        Wrap any page, layout or dashboard panel in <code>DovahShell</code>: it loads the fonts, the
        base styles and the appearance state — the page background ({" "}
        <code>black</code> or <code>image</code>) and window opacity (0–70), which every panel,
        dialog and popover follows through the <code>--dov-window-alpha</code> token.
      </p>
      <pre><code>{WRAP}</code></pre>

      <h2>Vite &amp; other React setups</h2>
      <p>
        Every component is plain React 19 + standard CSS. The only Next.js-specific file is{" "}
        <code>components/dovah/fonts.ts</code>, which uses <code>next/font/google</code>. In Vite,
        Remix, Astro, Electron or any other React setup, load the fonts in HTML and point the CSS
        variables at them instead:
      </p>
      <pre><code>{VITE_HTML}</code></pre>
      <pre><code>{VITE_CSS}</code></pre>
      <pre><code>{VITE_FONTS}</code></pre>

      <h2>Sizing scale</h2>
      <p>
        Base does not ship a full spacing system — components scope their own sizes in{" "}
        <code>em</code>, so they track the surrounding <code>font-size</code> and stay proportional
        on every screen size. The shared type steps below are the default scale for ornamental
        rules (see <code>DovahSeparator size</code>); reuse them in your own components.
      </p>
      <p>
        Width is a separate axis: components like <code>DovahSeparator</code> stretch to their
        parent (a <code>grid-cols</code>/<code>col-span</code> cell, <code>w-full</code>, a flex
        row, any block), so the declared layout width never fights the type-step height. Pass an
        explicit length (e.g. <code>midLength</code>) only when you want the ornament sized by its
        own content instead.
      </p>
      <p>
        <code>DovahSeparator</code> also comes in variants: <code>flipped</code> turns the ornament
        upside down, <code>variant="inverted"</code> moves the knots from the edges into the
        center — two halves facing each other, bars running outward — and <code>fade</code> makes
        the bars dissolve toward the outer edges instead of ending at a hard cut.
      </p>
      <table>
        <thead>
          <tr>
            <th>Token</th>
            <th>Value</th>
            <th>Meaning</th>
            <th>At 15px text</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>--dov-step-sm</code></td>
            <td><code>0.7em</code></td>
            <td>cap-height of the current text — a capital letter</td>
            <td>10.5px</td>
          </tr>
          <tr>
            <td><code>--dov-step-md</code></td>
            <td><code>1em</code></td>
            <td>text line height (default step)</td>
            <td>15px</td>
          </tr>
          <tr>
            <td><code>--dov-step-lg</code></td>
            <td><code>1.4em</code></td>
            <td>cap-height of a 2em-size heading (×2 step)</td>
            <td>21px</td>
          </tr>
        </tbody>
      </table>

      <h2>Manual installation</h2>
      <p>
        Prefer not to use the shadcn CLI? Copy the base files below into{" "}
        <code>components/dovah/</code>, then grab any component&apos;s source from its docs page:
      </p>
      <ul>
        {MANUAL.map((f) => (
          <li key={f}>
            <code>components/dovah/{f}</code>
          </li>
        ))}
      </ul>

      <blockquote>
        MIT. Copy, modify, and use these components freely in personal, open-source and commercial
        projects — <Link href="/license">full license</Link>.
      </blockquote>
    </div>
  );
}
