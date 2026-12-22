import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { catalog } from "../registry/catalog.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "registry/src");
const DEST = join(ROOT, "components/dovah");
const PUBLIC_R = join(ROOT, "public/r");

const cat = new Map(catalog.map((c) => [c.name, c]));

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function fileList(dir) {
  if (!existsSync(dir)) return [];
  return walk(dir)
    .map((f) => relative(dir, f))
    .filter((f) => !f.endsWith(".d.ts"))
    .sort();
}

function read(path) {
  return readFileSync(path, "utf8");
}

/** Binary assets are copied to the consumer dir but never embedded in JSON. */
const BINARY_EXT = /\.(ttf|otf|woff2?|jpg|jpeg|png|webp|gif|svg)$/;

function stripLicense(src) {
  // the registry JSONs carry their own MIT header; sources keep theirs.
  return src;
}

mkdirSync(DEST, { recursive: true });
mkdirSync(PUBLIC_R, { recursive: true });

const components = [];
for (const entry of readdirSync(SRC, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  if (entry.name === "base") continue;
  components.push(entry.name);
}
components.sort();

// ---------- base ----------
const baseFiles = fileList(join(SRC, "base"));
const baseJson = {
  $schema: "https://ui.shadcn.com/schema.json",
  name: "dovah-base",
  type: "registry:ui",
  description: "Dovah UI base: shell, theme context, fonts and design tokens.",
  files: baseFiles.filter((f) => !BINARY_EXT.test(f)).map((f) => ({
    path: `dovah/${f}`,
    type: f.endsWith(".css") ? "registry:style" : "registry:ui",
    content: stripLicense(read(join(SRC, "base", f))),
  })),
};
for (const f of baseFiles) {
  const dest = join(DEST, f);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(SRC, "base", f), dest);
}
writeFileSync(join(PUBLIC_R, "dovah-base.json"), JSON.stringify(baseJson, null, 2));

// ---------- components ----------
const all = [];
for (const name of components) {
  const dir = join(SRC, name);
  const meta = cat.get(name) ?? { deps: [], registryDeps: [] };
  for (const f of fileList(dir)) {
    const dest = join(DEST, name, f);
    mkdirSync(join(DEST, name, dirname(f)), { recursive: true });
    copyFileSync(join(dir, f), dest);
  }
  const files = fileList(dir).filter((f) => !BINARY_EXT.test(f)).map((f) => ({
    path: `dovah/${name}/${f}`,
    type: f.endsWith(".css") ? "registry:style" : "registry:ui",
    content: stripLicense(read(join(dir, f))),
  }));
  const json = {
    $schema: "https://ui.shadcn.com/schema.json",
    name: `dovah-${name}`,
    type: "registry:ui",
    description: meta.description ?? `Dovah UI — ${name}.`,
    dependencies: meta.deps ?? [],
    registryDependencies: ["dovah-base", ...(meta.registryDeps ?? [])],
    files,
  };
  writeFileSync(join(PUBLIC_R, `dovah-${name}.json`), JSON.stringify(json, null, 2));
  all.push(`dovah-${name}`);
}

// ---------- all ----------
const allJson = {
  $schema: "https://ui.shadcn.com/schema.json",
  name: "dovah-all",
  type: "registry:ui",
  description: "Every Dovah UI component and block at once.",
  registryDependencies: all,
  files: [],
};
writeFileSync(join(PUBLIC_R, "dovah-all.json"), JSON.stringify(allJson, null, 2));

console.log(`Synced ${all.length} components + base into components/dovah`);
console.log(`Registry JSONs in public/r: ${all.length + 2} (dovah-<name>.json, dovah-all.json)`);