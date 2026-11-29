import Image from "next/image";

import { APPS, SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center text-center">
        <Image src="/logo.png" alt={`${SITE.name} logo`} width={200} height={200} priority />
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{SITE.name}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Small, free tools for the games we play. No ads, and nothing sold.
        </p>
      </section>

      <section aria-labelledby="apps" className="mt-16">
        <h2 id="apps" className="text-sm font-semibold uppercase tracking-widest text-muted">
          Our apps
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((app) => (
            <li key={app.url}>
              <a
                href={app.url}
                className="block h-full rounded-xl border border-line bg-panel p-5 transition-colors hover:border-accent"
              >
                <span className="text-lg font-semibold">{app.name}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{app.summary}</span>
                <span className="mt-4 block text-sm text-accent">
                  {new URL(app.url).host} <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="account" className="mt-16 max-w-2xl">
        <h2 id="account" className="text-sm font-semibold uppercase tracking-widest text-muted">
          One account
        </h2>
        <p className="mt-4 leading-relaxed">
          Apps that need an account share one. Sign in with Google or Discord on any of them and
          you are the same person on the rest. Most of what we make needs no account at all.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Questions? Write to{" "}
          <a href={`mailto:${SITE.contactEmail}`} className="text-accent underline">
            {SITE.contactEmail}
          </a>
          .
        </p>
      </section>
    </>
  );
}
