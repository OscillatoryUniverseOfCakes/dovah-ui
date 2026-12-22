import type { Metadata } from "next";
import { Suspense } from "react";
import { DocsShell } from "@/components/docs/docs-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dovah UI — a Skyrim-flavoured shadcn component library",
  description:
    "Dovah UI: crafted stone components for React, shipped as a shadcn registry. Health bars, quest journals, compasses and dials — in the spirit of Skyrim.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <Suspense fallback={null}>
          <DocsShell>{children}</DocsShell>
        </Suspense>
      </body>
    </html>
  );
}