import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms for using ${SITE.name} apps.`,
};

export default function Terms() {
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;
  return (
    <article className="prose">
      <h1>Terms of Service</h1>
      <p className="meta">Effective {SITE.legalEffective}</p>

      <p>
        These terms cover this website and every app {SITE.name} (&quot;we&quot;) runs on{" "}
        <strong>silverscribe.dev</strong> and its subdomains. By using them you agree to these
        terms. If you do not agree, please do not use them.
      </p>

      <h2>What we offer</h2>
      <p>
        Our apps are free tools, made for the enjoyment of the games they relate to. We may change,
        pause or shut down any of them at any time, and we do not promise that an app or anything
        stored in it will remain available.
      </p>

      <h2>Accounts</h2>
      <ul>
        <li>Some apps let you sign in with Google or Discord. One account works across all of them.</li>
        <li>You must be at least 13 years old to create an account.</li>
        <li>
          You are responsible for what happens under your account. Tell us if you think it has been
          misused.
        </li>
        <li>You can ask us to delete your account at any time by writing to {mail}.</li>
      </ul>

      <h2>Acceptable use</h2>
      <p>When using our apps, do not:</p>
      <ul>
        <li>break the law, or upload anything unlawful, abusive, or that you have no right to share;</li>
        <li>harass, threaten or impersonate other people;</li>
        <li>try to break into, overload or disrupt the apps, or get at other people&apos;s data;</li>
        <li>use automated tools to copy the apps or their data in bulk without asking us first.</li>
      </ul>
      <p>We may remove content, and suspend or close accounts, that break these rules.</p>

      <h2>Your content</h2>
      <p>
        What you create or upload stays yours. You give us permission to store it and show it as
        needed to run the app for you and the people you share it with, and nothing more. You are
        responsible for having the right to upload it.
      </p>

      <h2>Our content, and other people&apos;s</h2>
      <p>
        The apps and their original design and code belong to {SITE.name}. Game names, artwork and
        data shown in our apps belong to their owners. Our apps are unofficial fan projects: they
        are not affiliated with, endorsed by or sponsored by the makers of the games they cover,
        or by Google or Discord.
      </p>
      <p>
        Game information in our apps comes from public and community sources. It may be incomplete,
        out of date or wrong, so do not rely on it for anything that matters.
      </p>

      <h2>No warranty</h2>
      <p>
        The apps are provided &quot;as is&quot; and &quot;as available&quot;, without warranties of
        any kind, whether express or implied, to the fullest extent the law allows.
      </p>

      <h2>Limit of liability</h2>
      <p>
        To the fullest extent the law allows, {SITE.name} is not liable for any indirect or
        consequential loss, or for loss of data, arising from your use of the apps. Nothing in
        these terms limits any rights you have that cannot be limited by law.
      </p>

      <h2>Changes</h2>
      <p>
        If we change these terms we will post the new version here with a new date. Using the apps
        after that date means you accept the new terms.
      </p>

      <h2>Contact</h2>
      <p>
        Write to {mail}. See also our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </article>
  );
}
