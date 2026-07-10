import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CONTACT_CHANNELS,
  LEGAL_LAST_UPDATED,
} from "@/lib/site-positioning";
import { SITE_URL } from "@/lib/site";
import { siteProseInlineLinkClassName } from "@/lib/site-ui";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for the Yogish Sekhar website: acceptable use, intellectual property, and how site terms relate to advisory engagements.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6 md:px-10 md:pb-20 md:pt-14">
      <article className="space-y-6 text-base leading-relaxed text-foreground/90">
        <header className="space-y-3 border-b border-border pb-6">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Terms of Use
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
          <p className="text-base text-foreground/80">
            These Terms of Use govern your access to and use of the Yogish
            Sekhar website at{" "}
            <a className={siteProseInlineLinkClassName} href={SITE_URL}>
              www.yogish-sekhar.com
            </a>
            . They are separate from any engagement letter or agreement that
            governs paid advisory or engineering work. By using this site, you
            agree to these terms.
          </p>
        </header>

        <Section title="Use of the site">
          <p>
            You may use this site for lawful purposes only. Do not transmit
            malware, spam, or content that infringes others&apos; rights through
            it. Do not impersonate Yogish Sekhar or misrepresent any
            relationship with him.
          </p>
        </Section>

        <Section title="Acceptable use">
          <p>To keep this site useful and safe for everyone, please do not:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              Probe, scan, or security-test this website without prior written
              authorisation — see &ldquo;Coordinated vulnerability
              disclosure&rdquo; below
            </li>
            <li>
              Attempt to gain unauthorised access to any systems, accounts, or
              data, or interfere with the availability or integrity of the site
            </li>
            <li>
              Scrape the site at unreasonable rates or use automated tools that
              materially burden the infrastructure
            </li>
            <li>
              Use site content to train, fine-tune, or evaluate machine-learning
              or AI models without prior written permission
            </li>
            <li>
              Use the Yogish Sekhar name in a way that suggests endorsement,
              partnership, or certification you do not have
            </li>
          </ul>
        </Section>

        <Section title="This site is informational; engagements are separate">
          <p>
            Content on this site describes Yogish Sekhar&apos;s background and
            areas of work in general terms. It is not, by itself, engineering
            advice, a security assessment, or a contract for services. Specific
            paid advisory or engineering work is scoped and governed by a
            separate written agreement.
          </p>
        </Section>

        <Section title="No advisory relationship">
          <p>
            Visiting this site, reading its content, or sending an enquiry does
            not by itself create a client, advisory, or fiduciary relationship.
            A client relationship begins only when both parties have agreed in
            writing to an engagement.
          </p>
        </Section>

        <Section title="Content and intellectual property">
          <p>
            Site content (text, design, and described methodologies) is owned
            by Yogish Sekhar or used with permission. You may share short excerpts
            with attribution and a link back to{" "}
            <a className={siteProseInlineLinkClassName} href={SITE_URL}>
              www.yogish-sekhar.com
            </a>
            . You may not copy substantial portions, modify, redistribute, or use
            the content to train AI models without prior written permission.
          </p>
        </Section>

        <Section title="Coordinated vulnerability disclosure">
          <p>
            If you believe you have found a security issue affecting this
            website, please report it responsibly before public disclosure.
            Contact via{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>{" "}
            with a clear subject line, or note the issue when you{" "}
            <a
              className={siteProseInlineLinkClassName}
              href={CONTACT_CHANNELS.scheduleCall}
              rel="noopener noreferrer"
              target="_blank"
            >
              schedule a call
            </a>
            . Please:
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              Do not exploit the issue beyond what is strictly necessary to
              demonstrate it
            </li>
            <li>
              Do not access, modify, or exfiltrate data that is not yours
            </li>
            <li>
              Do not perform actions that could degrade availability for other
              visitors
            </li>
            <li>
              Give a reasonable opportunity to investigate and remediate before
              any public disclosure
            </li>
          </ul>
        </Section>

        <Section title="Third-party links">
          <p>
            The site links to third-party websites and services (for example
            GitHub, LinkedIn, Google Calendar, and open-source projects). Your
            use of those services is subject to their own terms and privacy
            policies.
          </p>
        </Section>

        <Section title="Disclaimer">
          <p>
            The site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            without warranties of any kind, express or implied, to the maximum
            extent permitted by law.
          </p>
          <p>
            Examples and guidance on this site reflect past work or commonly
            applied practice; results vary by context. Nothing here constitutes
            legal, financial, or other professional advice.
          </p>
        </Section>

        <Section title="Limitation of liability">
          <p>
            To the maximum extent permitted by applicable law, Yogish Sekhar is
            not liable for any indirect, incidental, consequential, special, or
            exemplary damages arising from your access to or use of this
            website. Nothing in these terms limits liability that cannot lawfully
            be limited or excluded.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            We may update these terms. The &ldquo;Last updated&rdquo; date will be
            revised when changes are made. Continued use of the site after
            changes take effect indicates acceptance.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            For questions about these terms, contact via{" "}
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
