import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What ${SITE.name} collects, why, and how to have it removed.`,
};

export default function Privacy() {
  const mail = <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>;
  return (
    <article className="prose">
      <h1>Privacy Policy</h1>
      <p className="meta">Effective {SITE.legalEffective}</p>

      <p>
        This policy covers this website and every app {SITE.name} runs on{" "}
        <strong>silverscribe.dev</strong> and its subdomains. An app may have its own privacy page
        with more detail; where it does, that page adds to this one.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>We collect only what an app needs to work.</li>
        <li>We show no ads, run no advertising or analytics trackers, and never sell your data.</li>
        <li>You can ask us to show you or delete what we hold about you at any time.</li>
      </ul>

      <h2>What we collect</h2>
      <p>
        <strong>Account details, if you sign in.</strong> Most of our apps need no account. If you
        choose to sign in with Google or Discord, that service sends us your account ID with them,
        your name or username, your email address and your profile picture. We never see or store
        your Google or Discord password.
      </p>
      <p>
        <strong>What you create.</strong> Things you make or upload in an app, such as drawings,
        uploaded images, saved settings and a display name you type in.
      </p>
      <p>
        <strong>Technical details.</strong> Like any website, our server receives your IP address,
        browser type and the pages you request. We use these to deliver the page, to limit abuse
        and to fix faults. Where an app keeps a record to limit abuse, it is kept in a scrambled
        form and for a short time.
      </p>

      <h2>Cookies and browser storage</h2>
      <p>
        We use cookies and your browser&apos;s storage only to keep you signed in and to remember
        your settings in an app. We set no advertising or analytics cookies.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To run the apps and show you your own content.</li>
        <li>To let one account work across all of our apps.</li>
        <li>To keep the apps secure and working.</li>
        <li>To answer you when you write to us.</li>
      </ul>
      <p>We do not use your data for advertising, and we do not build profiles of you.</p>

      <h2>Who else is involved</h2>
      <p>We do not sell or rent your data. It reaches other companies only in these ways:</p>
      <ul>
        <li>
          <strong>Hosting.</strong> Our apps and their data run on a server we rent from InterServer,
          located in the United States.
        </li>
        <li>
          <strong>Sign-in.</strong> If you sign in with Google or Discord, that service learns that
          you signed in to us. Their own privacy policies cover what they do with that.
        </li>
        <li>
          <strong>Game data.</strong> Some apps load public game information straight from
          third-party services in your browser. Those services receive your IP address, as any
          website you visit does. They receive nothing from your account with us.
        </li>
        <li>
          <strong>The law.</strong> We may disclose data if the law requires it, or to protect
          someone from serious harm.
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        We keep your account and what you created until you delete them or ask us to. Some apps
        delete content on their own much sooner; an app says so where that applies. Backups are
        overwritten on a regular cycle, so deleted data leaves them shortly after.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          Ask for a copy of what we hold about you, or ask us to correct or delete it, by writing to{" "}
          {mail}. We will answer within 30 days.
        </li>
        <li>Remove our access from your Google or Discord account settings at any time.</li>
        <li>Clear our cookies and storage in your browser to sign out on that device.</li>
      </ul>
      <p>
        Depending on where you live, the law may give you further rights over your data. We honour
        such requests wherever you are.
      </p>

      <h2>Children</h2>
      <p>
        Our apps are not directed at children under 13, and we do not knowingly collect data from
        them. If you believe a child has given us data, write to us and we will delete it.
      </p>

      <h2>Security</h2>
      <p>
        Connections to our apps are encrypted, and access to stored data is restricted. No system
        is perfectly secure, and we cannot promise that ours is.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy we will post the new version here with a new date. If a change is
        significant, we will say so in the affected apps.
      </p>

      <h2>Contact</h2>
      <p>
        Write to {mail}. See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    </article>
  );
}
