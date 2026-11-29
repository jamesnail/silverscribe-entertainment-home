import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: "Small, free tools for the games we play.",
  openGraph: { siteName: SITE.name, type: "website", images: ["/logo.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
              <Image src="/logo.png" alt="" width={36} height={36} priority />
              <span>{SITE.name}</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">{children}</main>

        <footer className="border-t border-line">
          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted">
            <span>© 2026 {SITE.name}</span>
            <nav aria-label="Legal" className="flex gap-6">
              <Link href="/privacy" className="hover:text-silver">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-silver">
                Terms of Service
              </Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
