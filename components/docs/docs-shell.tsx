"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DovahShell } from "@/components/dovah/shell";
import { AppearanceControls } from "./appearance-controls";
import "./docs.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
  { href: "/installation", label: "Installation" },
  { href: "/license", label: "License" },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <DovahShell>
      <header className="docs-nav">
        <Link href="/" className="docs-nav__brand">
          <span className="docs-nav__rune" aria-hidden>
            ◆
          </span>
          <span className="docs-nav__title">Dovah UI</span>
        </Link>
        <nav className="docs-nav__links" aria-label="Docs">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="docs-nav__link"
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <span className="docs-nav__spacer" />
        <AppearanceControls />
      </header>
      <main>{children}</main>
      <footer className="docs-footer">
Dovah UI — MIT. Carved, not compiled.
      </footer>
    </DovahShell>
  );
}