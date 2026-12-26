import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  ExternalLink,
  Globe2,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import type { EnquiryCategory, ServiceStatus } from "@/data/defaultContent";
import educationCampusImg from "@/assets/generated/education-campus.jpg";
import educationCounsellingImg from "@/assets/generated/education-counselling.jpg";
import tradePortImg from "@/assets/generated/trade-port.jpg";
import tradeWarehouseImg from "@/assets/generated/trade-warehouse.jpg";
import digitalStudioImg from "@/assets/generated/digital-studio.jpg";

function StatusBadge({ status }: { status: ServiceStatus }) {
  if (status === "active") {
    return (
      <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-primary">
        Active
      </span>
    );
  }
  if (status === "in-development") {
    return (
      <span className="shrink-0 rounded-full border border-accent/35 bg-white px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-accent">
        In Dev
      </span>
    );
  }
  return (
    <span className="shrink-0 rounded-full border border-border bg-white px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-muted-foreground">
      Planned
    </span>
  );
}

export function DivisionsSection({
  onSelectCategory,
  libraryImage,
  engineeringImage,
}: {
  onSelectCategory: (category: EnquiryCategory) => void;
  libraryImage?: string;
  engineeringImage?: string;
}) {
  const { content } = useSiteContent();
  const education = content.divisions.find((d) => d.id === "education");
  const trade = content.divisions.find((d) => d.id === "trade");
  const digital = content.divisions.find((d) => d.id === "digital");

  return (
    <section id="divisions" className="section-space scroll-mt-24 bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-5 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <Layers className="size-3.5" /> Three Business Divisions
              </span>
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Strictly three verticals.{" "}
                <span className="font-serif-accent text-primary">One unified group.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Each vertical operates with specialized workflows and transparent status labeling—clearly
              distinguishing active services from in-development and planned initiatives.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-20 lg:space-y-28">
          {/* A. FEREX EDUCATION */}
          {education && (
            <article id="education" className="scroll-mt-28">
              <div className="division-edu-grid">
                <Reveal variant="right">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-primary text-white shadow-sm">
                      <GraduationCap className="size-5" />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                        Division {education.number} · {education.verticalLabel}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                        {education.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-primary sm:ml-auto">
                      {education.statusLabel}
                    </span>
                  </div>

                  <p className="mt-6 font-display text-xl font-bold leading-snug text-primary sm:text-2xl">
                    {education.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {education.overview}
                  </p>

                  {education.portalNote && (
                    <div className="mt-6 rounded-2xl border border-primary/15 bg-blush/65 p-4 text-xs leading-relaxed text-foreground/85 sm:text-sm">
                      <span className="font-bold text-primary">FEREX Student Portal: </span>
                      {education.portalNote}
                    </div>
                  )}

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {education.services.map((svc) => (
                      <li
                        key={svc.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3.5 py-2.5 text-xs font-medium text-foreground"
                      >
                        <span className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-primary" />
                          <span>{svc.label}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Role in the Group:</strong>{" "}
                    {education.groupRole}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {education.officialUrl && (
                      <a
                        href={education.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
                      >
                        <span>{education.officialUrlLabel ?? "Visit Official Website"}</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory("Education Partnerships")}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-blush"
                    >
                      <span>{education.ctaLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="clip" delay={120}>
                  <div className="division-edu-collage">
                    <div className="img-frame relative rounded-3xl border border-border sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[430px]">
                      <img
                        src={educationCampusImg}
                        alt="International university students walking across a sunlit European campus courtyard"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 bg-white/92 px-4 py-3 backdrop-blur-md">
                        <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-accent">
                          Official Vertical Website
                        </p>
                        <a
                          href="https://ferexeducation.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1 font-display text-sm font-bold text-primary hover:underline"
                        >
                          ferexeducation.com <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </div>
                    <div className="img-frame rounded-3xl border border-border aspect-[4/3]">
                      <img
                        src={educationCounsellingImg}
                        alt="Education advisor reviewing study-abroad admission documents with an Indian applicant"
                        loading="lazy"
                      />
                    </div>
                    {libraryImage ? (
                      <div className="img-frame rounded-3xl border border-border aspect-[4/3]">
                        <img
                          src={libraryImage}
                          alt="Students collaborating in a sunlit European university library"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="flex flex-col justify-between rounded-3xl border border-primary/15 bg-primary p-5 text-white">
                        <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#F3C4D4]">
                          Student Focus
                        </span>
                        <div className="mt-6">
                          <p className="font-display text-lg font-bold leading-snug">
                            Poland &amp; European Study Pathways
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-white/80">
                            End-to-end documentation, application tracking, and pre-departure
                            preparation via the FEREX Student Portal.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>
            </article>
          )}

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* B. FEREX GLOBAL TRADE */}
          {trade && (
            <article id="trade" className="scroll-mt-28">
              <div className="division-trade-grid">
                <Reveal variant="clip" className="order-2 lg:order-1">
                  <div className="space-y-4">
                    <div className="img-frame rounded-3xl border border-border aspect-[16/10]">
                      <img
                        src={tradePortImg}
                        alt="International maritime container terminal with burgundy and neutral shipping containers"
                        loading="lazy"
                      />
                    </div>
                    <div className="trade-split-photos">
                      <div className="img-frame rounded-3xl border border-border aspect-[4/3]">
                        <img
                          src={tradeWarehouseImg}
                          alt="International trade specialists inspecting export cargo crates and documentation"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-col justify-between rounded-3xl border border-border bg-blush/65 p-5">
                        <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-accent">
                          Coordination Framework
                        </span>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {(trade.processSteps ?? []).map((step, idx) => (
                            <span
                              key={step}
                              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-[0.66rem] font-semibold text-foreground"
                            >
                              <span className="text-primary">0{idx + 1}</span> {step}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                          Active trade execution rolls out alongside applicable statutory
                          registrations (IEC / GST).
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="left" delay={100} className="order-1 lg:order-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl border border-primary/20 bg-blush text-primary">
                      <Globe2 className="size-5" />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                        Division {trade.number} · {trade.verticalLabel}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                        {trade.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-primary/25 bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.08em] text-primary sm:ml-auto">
                      {trade.statusLabel}
                    </span>
                  </div>

                  <p className="mt-6 font-display text-xl font-bold leading-snug text-primary sm:text-2xl">
                    {trade.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {trade.overview}
                  </p>

                  {/* Explicit distinction between Current vs Planned */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-primary/20 bg-blush/55 p-4">
                      <p className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary">
                        <Check className="size-3.5" /> Current Operations
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-foreground/85">
                        {(trade.currentHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-border bg-white p-4">
                      <p className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        <Clock3 className="size-3.5 text-accent" /> Planned Activities
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                        {(trade.plannedHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/55" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {trade.services.map((svc) => (
                      <div
                        key={svc.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 py-2 text-xs text-foreground"
                      >
                        <span className="truncate font-medium">{svc.label}</span>
                        <StatusBadge status={svc.status} />
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Role in the Group:</strong>{" "}
                    {trade.groupRole}
                  </p>

                  <div className="mt-7">
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory("Global Trade Enquiries")}
                      className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
                    >
                      <span>{trade.ctaLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </Reveal>
              </div>
            </article>
          )}

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* C. FEREX DIGITAL */}
          {digital && (
            <article id="digital" className="scroll-mt-28">
              <div className="division-digital-grid">
                <Reveal variant="right">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-primary text-white shadow-sm">
                      <Code2 className="size-5" />
                    </span>
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                        Division {digital.number} · {digital.verticalLabel}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                        {digital.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-primary sm:ml-auto">
                      {digital.statusLabel}
                    </span>
                  </div>

                  <p className="mt-6 font-display text-xl font-bold leading-snug text-primary sm:text-2xl">
                    {digital.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {digital.overview}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-primary/20 bg-blush/55 p-4">
                      <p className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary">
                        <Check className="size-3.5" /> Currently Offered
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-foreground/85">
                        {(digital.currentHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-border bg-white p-4">
                      <p className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        <Sparkles className="size-3.5 text-accent" /> Under Development
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                        {(digital.plannedHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/55" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {digital.services.map((svc) => (
                      <div
                        key={svc.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 py-2 text-xs text-foreground"
                      >
                        <span className="truncate font-medium">{svc.label}</span>
                        <StatusBadge status={svc.status} />
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 border-l-2 border-primary pl-4 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Role in the Group:</strong>{" "}
                    {digital.groupRole}
                  </p>

                  <div className="mt-7">
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory("Digital Solutions")}
                      className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
                    >
                      <span>{digital.ctaLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="clip" delay={120}>
                  <div className="space-y-4">
                    <div className="img-frame rounded-3xl border border-border aspect-[16/10]">
                      <img
                        src={digitalStudioImg}
                        alt="Software engineers collaborating inside a bright white and burgundy digital studio"
                        loading="lazy"
                      />
                    </div>
                    {engineeringImage ? (
                      <div className="img-frame rounded-3xl border border-border aspect-[16/9]">
                        <img
                          src={engineeringImage}
                          alt="Modern enterprise platform and workflow automation design workspace"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-3xl border border-border bg-blush/60 p-5">
                          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                            Internal Ecosystem
                          </p>
                          <p className="mt-2 font-display text-base font-bold text-primary">
                            Portal Engineering
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            Powering the group corporate profile, content management, and student
                            onboarding workflows.
                          </p>
                        </div>
                        <div className="rounded-3xl border border-border bg-white p-5">
                          <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                            Client Delivery
                          </p>
                          <p className="mt-2 font-display text-base font-bold text-foreground">
                            Transparent Roadmaps
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            Clear distinction between deployed capabilities and custom modules
                            under development.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
