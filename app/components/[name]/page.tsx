"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { catalog } from "@/registry/catalog.mjs";
import { PROPS } from "@/components/docs/lib/components";
import { EXAMPLES } from "@/components/docs/lib/examples";
import { EXAMPLES_FORMS } from "@/components/docs/lib/examples-2";
import { EXAMPLES_HUD } from "@/components/docs/lib/examples-3";
import { SNIPPETS, EXPORTS } from "@/components/docs/lib/snippets";
import { CopyButton } from "@/components/docs/copy-button";
import { DovahButton } from "@/components/dovah/button";
import { DovahSeparator } from "@/components/dovah/separator";

const ALL: Record<
  string,
  { el: React.ReactNode; code?: string; note?: string; stage?: "stack"; features?: { heading: string; el: React.ReactNode; code: string }[] }
> = {
  ...EXAMPLES,
  ...Object.fromEntries(Object.entries(EXAMPLES_FORMS).map(([k, el]) => [k, { el }])),
  ...Object.fromEntries(Object.entries(EXAMPLES_HUD).map(([k, el]) => [k, { el }])),
};

export default function ComponentDocPage() {
  return (
    <Suspense fallback={null}>
      <ComponentDoc />
    </Suspense>
  );
}

/** One feature example: a Live/Usage tab pair instead of two stacked blocks. */
function FeatureBlock({ heading, el, code }: { heading: string; el: React.ReactNode; code: string }) {
  const [tab, setTab] = useState<"live" | "usage">("live");
  return (
    <section className="docs-feature">
      <h3>{heading}</h3>
      <div className="docs-feature__tabs" role="tablist" aria-label={`${heading} — example tabs`}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "live"}
          className={tab === "live" ? "is-on" : undefined}
          onClick={() => setTab("live")}
        >
          Live
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "usage"}
          className={tab === "usage" ? "is-on" : undefined}
          onClick={() => setTab("usage")}
        >
          Usage
        </button>
      </div>
      {tab === "live" ? (
        <div className="comp-stage">
          <div className="comp-stage__inner comp-stage__inner--stack">{el}</div>
        </div>
      ) : (
        <div className="docs-code">
          <pre>
            <code>{code}</code>
          </pre>
          <CopyButton text={code} />
        </div>
      )}
    </section>
  );
}

function ComponentDoc() {
  const params = useParams<{ name: string }>();
  const name = params.name;
  const meta = catalog.find((c) => c.name === name);
  if (!meta) {
    return (
      <div className="docs-wrap docs-prose">
        <h1>Lost</h1>
        <p>No component named <code>{name}</code> in the catalogue.</p>
        <DovahButton variant="solid" asChild>
          <Link href="/components">Back to the Armoury</Link>
        </DovahButton>
      </div>
    );
  }
  const ex = ALL[name];
  const code = ex?.code ?? SNIPPETS[name];
  const exportsList = EXPORTS[name];
  const props = PROPS[name] ?? [];
  const deps = meta.deps ?? [];
  const registryDeps = meta.registryDeps ?? [];
  const installUrl = `pnpm dlx shadcn@latest add @dovah/${name}`;
  const fullUrl = `https://raw.githubusercontent.com/OscillatoryUniverseOfCakes/dovah-ui/main/public/r/dov-${name}.json`;

  return (
    <div className="docs-wrap docs-prose">
      <div className="comp-head">
        <div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
            <span className="docs-tag">{name}</span>
            {registryDeps.length > 0 || deps.length > 0 ? <span className="docs-tag">has deps</span> : null}
            <span className="docs-tag">MIT</span>
          </div>
          <h1 style={{ margin: 0 }}>{name}</h1>
        </div>
        <DovahButton variant="ghost" size="sm" asChild>
          <Link href="/components">← Armoury</Link>
        </DovahButton>
      </div>
      <p>{meta.description}</p>

      {/* install */}
      <h3>Install</h3>
      <div className="install-block">
        <pre><code>{installUrl}</code></pre>
        <CopyButton text={installUrl} />
      </div>
      <p style={{ fontSize: 13, marginTop: -10 }}>
        or directly: <code>{fullUrl}</code>
      </p>

      {/* import */}
      {exportsList ? (
        <>
          <h3>Import</h3>
          <div className="docs-code">
            <pre><code>{`import { ${exportsList} } from "@/components/dovah/${name}";`}</code></pre>
          </div>
        </>
      ) : null}

      {/* live example / per-feature tab pairs */}
      {ex?.features ? (
        <>
          <h3>Examples</h3>
          {ex.features.map((f) => (
            <FeatureBlock key={f.heading} heading={f.heading} el={f.el} code={f.code} />
          ))}
        </>
      ) : ex ? (
        <>
          <h3>Live example</h3>
          <div className={`comp-stage ${ex.stage === "stack" ? "" : ""}`}>
            <div className={`comp-stage__inner ${ex.stage === "stack" ? "comp-stage__inner--stack" : ""}`}>
              {ex.el}
            </div>
          </div>
          {ex.note ? <p style={{ fontSize: 13 }}>{ex.note}</p> : null}
        </>
      ) : null}

      {/* code */}
      {!ex?.features && code ? (
        <>
          <h3>Usage</h3>
          <div className="docs-code">
            <pre><code>{code}</code></pre>
            <CopyButton text={code} />
          </div>
        </>
      ) : null}

      {/* props */}
      {props.length > 0 ? (
        <>
          <h3>Props</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {props.map((p) => (
                <tr key={p.name}>
                  <td><code>{p.name}</code></td>
                  <td><code>{p.type}</code></td>
                  <td>{p.default ? <code>{p.default}</code> : "—"}</td>
                  <td>{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}

      {/* deps */}
      {(deps.length > 0 || registryDeps.length > 0) ? (
        <>
          <h3>Dependencies</h3>
          <p>
            {deps.join(", ") || "none (npm)"}
            {" · "}
            {registryDeps.join(", ") || "none (registry)"}
          </p>
        </>
      ) : null}

      <DovahSeparator style={{ marginTop: 44 }} />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, flexWrap: "wrap", gap: 10 }}>
        <DovahButton variant="outline" size="sm" asChild>
          <Link href="/components">← All components</Link>
        </DovahButton>
        <DovahButton variant="solid" size="sm" asChild>
          <Link href="/installation">How installation works →</Link>
        </DovahButton>
      </div>
    </div>
  );
}
