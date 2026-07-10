import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CONTACT_CHANNELS,
  LEGAL_LAST_UPDATED,
  SITE_ENTITY_PERSON_DESCRIPTION,
} from "@/lib/site-positioning";
import { SITE_URL } from "@/lib/site";
import { siteProseInlineLinkClassName } from "@/lib/site-ui";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How the Yogish Sekhar website collects, uses, and protects your information when you visit or schedule a call.",
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
      <article className="space-y-6 text-base leading-relaxed text-foreground/90">
        <header className="space-y-3 border-b border-border pb-6">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Privacy
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
          <p className="text-base text-foreground/80">
            {SITE_ENTITY_PERSON_DESCRIPTION} This policy describes how the
            Yogish Sekhar website collects, uses, and protects your information
            when you visit{" "}
            <a className={siteProseInlineLinkClassName} href={SITE_URL}>
              www.yogish-sekhar.com
            </a>{" "}
            or use the contact options on this site.
          </p>
        </header>

        <Section title="Data controller">
          <p>
            The data controller responsible for this website is Yogish Sekhar.
            For questions about this policy or to exercise your privacy rights,
            contact via{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>{" "}
            or{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.scheduleCall}
              rel="noopener noreferrer"
              target="_blank"
            >
              schedule a call
            </a>
            .
          </p>
        </Section>

        <Section title="What this policy covers">
          <p>
            This policy covers the Yogish Sekhar public website and enquiries
            you send through the contact options listed on it. It does{" "}
            <em>not</em> cover paid advisory or engineering engagements: those
            are governed by a separate engagement letter or agreement and, where
            personal data is processed on your behalf, a Data Processing
            Agreement.
          </p>
        </Section>

        <Section title="When you visit">
          <p>
            This website is hosted by Vercel, Inc. When you visit, Vercel
            collects data necessary to run the site and protect its platform,
            including:
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>Information about your browser, network, and device</li>
            <li>Links you clicked to reach this site</li>
            <li>Pages you visit</li>
            <li>Your IP address</li>
          </ul>
          <p>
            Vercel uses this data to operate the website and improve its
            services. Data is analysed in de-personalised form where possible.{" "}
            <strong>Legal basis (UK/EU):</strong> Legitimate interest (operating
            and securing the website). See{" "}
            <a
              className={siteProseInlineLinkClassName}
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel&apos;s privacy policy
            </a>
            .
          </p>
        </Section>

        <Section title="Cookies and local storage">
          <h3 className="text-lg font-semibold tracking-tight">
            Functional and required
          </h3>
          <p>
            This site uses cookies set by Vercel that are required for the site
            to function and to be served securely. See{" "}
            <a
              className={siteProseInlineLinkClassName}
              href="https://vercel.com/legal/cookie-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              cookies Vercel uses
            </a>
            .
          </p>
          <h3 className="text-lg font-semibold tracking-tight">
            Theme preference
          </h3>
          <p>
            If you change the colour theme (light, dark, or system), your choice
            is stored in your browser&apos;s local storage so the site can
            remember it on your next visit. This is not used for tracking or
            advertising.
          </p>
          <h3 className="text-lg font-semibold tracking-tight">
            Analytics
          </h3>
          <p>
            This site uses{" "}
            <a
              className={siteProseInlineLinkClassName}
              href="https://vercel.com/docs/analytics"
              rel="noopener noreferrer"
              target="_blank"
            >
              Vercel Analytics
            </a>{" "}
            to collect anonymous page-view statistics (which pages are visited,
            approximate geography, and device type). Vercel Analytics does not
            use advertising cookies or cross-site tracking. Analytics loads
            after the page is idle so it does not block the initial render.
          </p>
          <h3 className="text-lg font-semibold tracking-tight">
            Advertising and third-party trackers
          </h3>
          <p>
            This site does not use advertising networks, social pixels, or other
            third-party marketing trackers. If that changes, this policy will be
            updated and (where required) consent will be requested before any
            non-essential cookies are set.
          </p>
        </Section>

        <Section title="Business enquiries">
          <p>
            The primary contact options on this site are a{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.scheduleCall}
              rel="noopener noreferrer"
              target="_blank"
            >
              scheduling link
            </a>{" "}
            and{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            . When you reach out, we typically receive:
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>Your name and email address</li>
            <li>
              Your role and organisation (if you choose to share them)
            </li>
            <li>
              Any context you include — which may describe your silicon
              engineering organisation, EDA strategy, verification programmes, or
              commercial plans
            </li>
          </ul>
          <p>
            We use this information only to respond to you and discuss a
            possible engagement.{" "}
            <strong>
              We do not add you to a marketing list or newsletter without your
              explicit request.
            </strong>{" "}
            We do not sell, rent, or share your information for advertising.{" "}
            <strong>Legal basis (UK/EU):</strong> Legitimate interest
            (responding to business enquiries) or, where applicable, steps prior
            to entering a contract.
          </p>
        </Section>

        <Section title="Confidentiality">
          <p>
            Technical and commercial information you share in connection with a
            possible advisory or engineering engagement is treated as
            confidential. Access is limited to what is needed to respond or
            scope work. Where a separate non-disclosure agreement applies, that
            agreement governs.
          </p>
        </Section>

        <Section title="Third-party content and technologies">
          <h3 className="text-lg font-semibold tracking-tight">Fonts</h3>
          <p>
            This site uses the Inter font via Next.js&apos;s{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
              next/font
            </code>
            . Fonts are self-hosted at build time; no request is made to Google
            when you load a page.
          </p>
          <h3 className="text-lg font-semibold tracking-tight">
            Embedded content
          </h3>
          <p>
            This site does not embed third-party iframes or trackers by default.
            External links (for example GitHub, LinkedIn, or Google Calendar)
            are subject to those providers&apos; policies when you visit them.
          </p>
        </Section>

        <Section title="Third-party processors">
          <p>We use the following processors to operate this public site:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>Vercel</strong> — Hosting, platform-level security, and
              privacy-friendly page-view analytics
            </li>
            <li>
              <strong>Google Calendar</strong> — Scheduling, when you book a
              call through the link on this site
            </li>
            <li>
              <strong>LinkedIn</strong> — Professional networking, when you
              contact via the profile link on this site
            </li>
          </ul>
        </Section>

        <Section title="International transfers">
          <p>
            Data may be transferred to and processed in countries outside your
            jurisdiction, including the United States, where our service
            providers operate. Transfers from the UK and EU/EEA use appropriate
            safeguards as described in each provider&apos;s privacy policy.
          </p>
        </Section>

        <Section title="Retention">
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>When you visit:</strong> Per Vercel&apos;s policy
            </li>
            <li>
              <strong>Business enquiries:</strong> Retained as needed to respond
              and for a reasonable follow-up period
            </li>
          </ul>
        </Section>

        <Section title="Security">
          <p>
            For this marketing site we use HTTPS hosting (Vercel), collect only
            the data required to operate the site and respond to enquiries, and
            keep dependencies current. For security issues affecting this
            website, see the coordinated disclosure section in our{" "}
            <Link className={siteProseInlineLinkClassName} href="/terms">
              Terms of Use
            </Link>
            .
          </p>
        </Section>

        <Section title="Children">
          <p>
            This site is directed at semiconductor engineering and technology
            professionals. It is not directed at children under 16 (or 13 in the
            US), and we do not knowingly collect personal data from children.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Depending on where you live, you may have rights to access, correct,
            delete, or restrict processing of your personal data. To exercise
            your rights, contact via{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>{" "}
            or{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.scheduleCall}
              rel="noopener noreferrer"
              target="_blank"
            >
              schedule a call
            </a>
            . We will respond within the timeframes required by applicable law.
          </p>
        </Section>

        <Section title="Automated decision-making and profiling">
          <p>
            We do not use automated decision-making or profiling on this website
            that produces legal effects or similarly significantly affects you.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            This policy may be updated from time to time. The &ldquo;Last
            updated&rdquo; date at the top will be revised when changes are made.
          </p>
          <p className="text-sm text-muted-foreground">
            This policy is provided for informational purposes and does not
            constitute legal advice.
          </p>
        </Section>

        <div className="pt-6">
          <Button variant="ghost" size="lg" className="gap-1.5" asChild>
            <Link href="/">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
          </Button>
        </div>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="space-y-3 text-foreground/80">{children}</div>
    </section>
  );
}
