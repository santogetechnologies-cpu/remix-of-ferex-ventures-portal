import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useSiteContent } from "@/context/SiteContentContext";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | FEREX VENTURES PRIVATE LIMITED" },
      {
        name: "description",
        content:
          "Terms & Conditions governing use of the FEREX VENTURES PRIVATE LIMITED corporate website.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen bg-white text-foreground">
      <SiteHeader solid />
      <main className="container-corporate pb-20 pt-32 lg:pt-36">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-3.5" /> Back to Corporate Homepage
        </Link>

        <div className="mt-6 max-w-3xl">
          <span className="eyebrow">
            <FileText className="size-3.5" /> Governance Terms
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Terms &amp; <span className="font-serif-accent text-primary">Conditions</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Entity: <strong className="text-foreground">{content.corporate.legalName}</strong> · CIN:{" "}
            {content.corporate.statutory.cin} · Last updated: {content.lastUpdated}
          </p>
        </div>

        <div className="mt-12 max-w-3xl space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-primary">1. Informational Purpose</h2>
            <p className="mt-3">
              This website serves as the official digital corporate profile of{" "}
              {content.corporate.legalName}. Content published here is provided for general
              corporate information, partnership discovery, and enquiry routing across FEREX
              Education, FEREX Global Trade, and FEREX Digital.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              2. Statutory Incorporation Disclaimer
            </h2>
            <p className="mt-3">{content.corporate.statutory.disclaimer}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              3. Active vs. Planned Capabilities
            </h2>
            <p className="mt-3">
              Descriptions of planned markets, expansion locations, ongoing partnership discussions,
              and in-development services reflect strategic intent rather than existing branch
              offices, binding commercial commitments, or active regulatory licenses.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              4. Third-Party Verification &amp; External Links
            </h2>
            <p className="mt-3">
              Independent verification of corporate registration status may be conducted through the
              Ministry of Corporate Affairs portal at{" "}
              <a
                href={content.corporate.statutory.mcaPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                mca.gov.in
              </a>
              . External division portals and third-party sites are governed by their respective
              terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              5. Intellectual Property
            </h2>
            <p className="mt-3">
              The FEREX brand mark, layout, corporate copy, and visual assets displayed on this site
              belong to {content.corporate.legalName} or their respective licensors and may not be
              reproduced without written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">6. Governing Law</h2>
            <p className="mt-3">
              These terms are governed by the laws of India, with corporate jurisdiction corresponding
              to the registered office of {content.corporate.legalName} in Ernakulam, Kerala, India.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
