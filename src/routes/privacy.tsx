import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useSiteContent } from "@/context/SiteContentContext";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | FEREX VENTURES PRIVATE LIMITED" },
      {
        name: "description",
        content: "Privacy Policy of FEREX VENTURES PRIVATE LIMITED (CIN: U46900KL2026PTC100662).",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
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
            <ShieldCheck className="size-3.5" /> Legal & Compliance
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Privacy <span className="font-serif-accent text-primary">Policy</span>
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Entity: <strong className="text-foreground">{content.corporate.legalName}</strong> · CIN:{" "}
            {content.corporate.statutory.cin} · Last updated: {content.lastUpdated}
          </p>
        </div>

        <div className="mt-12 max-w-3xl space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-display text-xl font-bold text-primary">1. Scope</h2>
            <p className="mt-3">
              This Privacy Policy describes how {content.corporate.legalName} handles information
              submitted through this corporate website ({content.contact.websiteUrl}) covering
              general corporate enquiries, education partnerships, global trade enquiries, digital
              solutions enquiries, and business collaborations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              2. Information We Collect
            </h2>
            <p className="mt-3">
              When you voluntarily submit an enquiry form, we collect your name, organization (if
              provided), email address, phone number, country, enquiry category, and message so your
              request can be routed to the appropriate division. Please do not submit sensitive
              personal identification documents, financial credentials, or confidential records
              through the public website enquiry form.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              3. Local Management Storage
            </h2>
            <p className="mt-3">
              Enquiry records and editable corporate content created in the browser Management Portal
              are currently stored locally within the user&apos;s browser storage unless connected to
              an organization-managed backend database.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              4. External Division Websites
            </h2>
            <p className="mt-3">
              Links to dedicated division platforms—such as FEREX Education at{" "}
              <a
                href={content.contact.educationWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                ferexeducation.com
              </a>
              —may be governed by separate operational terms and privacy notices published on those
              domains.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">
              5. Protection of Confidential Records
            </h2>
            <p className="mt-3">
              We publish only verified statutory corporate details appropriate for public due
              diligence. Personal identification documents, confidential commercial agreements, and
              sensitive internal filings are never published on this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-primary">6. Registered Office</h2>
            <p className="mt-3 text-foreground">
              {content.corporate.legalName}
              <br />
              {content.corporate.statutory.registeredAddress}
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
