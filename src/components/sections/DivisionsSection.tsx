import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  Globe2,
  GraduationCap,
} from "lucide-react";
import { Reveal } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import type { EnquiryCategory, ServiceStatus } from "@/data/defaultContent";
import educationCounsellingImg from "@/assets/generated/education-counselling.jpg";
import tradePortImg from "@/assets/generated/trade-port.jpg";
import tradeWarehouseImg from "@/assets/generated/trade-warehouse.jpg";
import digitalStudioImg from "@/assets/generated/digital-studio.jpg";

function StatusDot({ status }: { status: ServiceStatus }) {
  if (status === "active") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.65rem] font-semibold text-primary">
        <span className="size-1.5 rounded-full bg-primary" />
        Active
      </span>
    );
  }
  if (status === "in-development") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.65rem] font-semibold text-accent">
        <span className="size-1.5 rounded-full bg-accent" />
        In Dev
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.65rem] font-medium text-muted-foreground">
      <span className="size-1.5 rounded-full bg-border" />
      Planned
    </span>
  );
}

export function DivisionsSection({
  onSelectCategory,
  libraryImage,
}: {
  onSelectCategory: (category: EnquiryCategory) => void;
  libraryImage?: string;
}) {
  const { content } = useSiteContent();
  const education = content.divisions.find((d) => d.id === "education");
  const trade = content.divisions.find((d) => d.id === "trade");
  const digital = content.divisions.find((d) => d.id === "digital");

  return (
    <section id="divisions" className="section-space scroll-mt-20 border-t border-border/70 bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-4 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow-plain">Business Divisions</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Three verticals.{" "}
                <span className="font-serif-accent text-primary">One standard.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Active capabilities are clearly separated from in-development and planned initiatives.
            </p>
          </div>
        </Reveal>

        <div className="space-y-24 lg:space-y-32">
          {/* 01 FEREX Education */}
          {education && (
            <article id="education" className="scroll-mt-28">
              <div className="division-edu-grid">
                <Reveal variant="right">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-primary text-white">
                      <GraduationCap className="size-4.5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                      01 · {education.verticalLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                    {education.name}
                  </h3>
                  <p className="mt-2 font-serif-accent text-xl text-primary sm:text-2xl">
                    {education.tagline}
                  </p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {education.overview}
                  </p>

                  {education.portalNote && (
                    <p className="mt-4 border-l-2 border-primary pl-4 text-xs leading-relaxed text-foreground/80 sm:text-sm">
                      <strong className="text-primary">FEREX Student Portal:</strong>{" "}
                      {education.portalNote}
                    </p>
                  )}

                  <ul className="mt-7 grid gap-x-6 gap-y-2.5 border-t border-border/70 pt-6 sm:grid-cols-2">
                    {education.services.map((svc) => (
                      <li key={svc.id} className="flex items-center gap-2 text-sm text-foreground/85">
                        <Check className="size-3.5 shrink-0 text-primary" />
                        <span>{svc.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {education.officialUrl && (
                      <a
                        href={education.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
                      >
                        <span>Visit ferexeducation.com</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory("Education Partnerships")}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-xs font-semibold text-primary transition-colors hover:border-primary/45 hover:bg-blush"
                    >
                      <span>Partner Enquiries</span>
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                </Reveal>

                <Reveal variant="clip" delay={100}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="img-frame rounded-3xl aspect-[4/5]">
                      <img
                        src={educationCounsellingImg}
                        alt="Education advisor speaking with an applicant across a sunlit desk"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      {libraryImage ? (
                        <div className="img-frame flex-1 rounded-3xl aspect-[4/3] sm:aspect-auto">
                          <img
                            src={libraryImage}
                            alt="Students studying in a sunlit European university library"
                            loading="lazy"
                          />
                        </div>
                      ) : null}
                      <a
                        href="https://ferexeducation.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-3xl bg-primary px-6 py-5 text-white transition-colors hover:bg-primary-bright"
                      >
                        <div>
                          <span className="block text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#F3C4D4]">
                            Official Portal
                          </span>
                          <span className="mt-1 block font-display text-base font-bold">
                            ferexeducation.com
                          </span>
                        </div>
                        <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </article>
          )}

          {/* 02 FEREX Global Trade */}
          {trade && (
            <article id="trade" className="scroll-mt-28 border-t border-border/60 pt-20 lg:pt-28">
              <div className="division-trade-grid">
                <Reveal variant="clip" className="order-2 lg:order-1">
                  <div className="space-y-4">
                    <div className="img-frame rounded-3xl aspect-[16/10]">
                      <img
                        src={tradePortImg}
                        alt="Aerial view of maritime container terminal with burgundy and neutral containers"
                        loading="lazy"
                      />
                    </div>
                    <div className="trade-split-photos">
                      <div className="img-frame rounded-3xl aspect-[4/3]">
                        <img
                          src={tradeWarehouseImg}
                          alt="Trade professionals inspecting export cargo and documentation"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex flex-col justify-between rounded-3xl bg-blush p-6">
                        <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                          Process Flow
                        </span>
                        <ol className="mt-4 space-y-1.5 text-xs font-semibold text-foreground">
                          {(trade.processSteps ?? []).map((step, i) => (
                            <li key={step} className="flex items-center gap-2.5">
                              <span className="text-primary">0{i + 1}</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal variant="left" delay={100} className="order-1 lg:order-2">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-blush text-primary">
                      <Globe2 className="size-4.5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                      02 · {trade.verticalLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                    {trade.name}
                  </h3>
                  <p className="mt-2 font-serif-accent text-xl text-primary sm:text-2xl">
                    {trade.tagline}
                  </p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {trade.overview}
                  </p>

                  <div className="mt-7 grid gap-6 border-t border-border/70 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
                        Current Operations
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
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        Planned Activities
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                        {(trade.plannedHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/45" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-border/60 pt-5">
                    {trade.services.map((svc) => (
                      <div
                        key={svc.id}
                        className="flex items-center justify-between gap-4 py-1 text-xs"
                      >
                        <span className="font-medium text-foreground/90">{svc.label}</span>
                        <StatusDot status={svc.status} />
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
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

          {/* 03 FEREX Digital */}
          {digital && (
            <article id="digital" className="scroll-mt-28 border-t border-border/60 pt-20 lg:pt-28">
              <div className="division-digital-grid">
                <Reveal variant="right">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-primary text-white">
                      <Code2 className="size-4.5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                      03 · {digital.verticalLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                    {digital.name}
                  </h3>
                  <p className="mt-2 font-serif-accent text-xl text-primary sm:text-2xl">
                    {digital.tagline}
                  </p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {digital.overview}
                  </p>

                  <div className="mt-7 grid gap-6 border-t border-border/70 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-primary">
                        Currently Offered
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
                    <div>
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        Under Development
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted-foreground">
                        {(digital.plannedHighlights ?? []).map((item) => (
                          <li key={item} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent/45" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-border/60 pt-5">
                    {digital.services.map((svc) => (
                      <div
                        key={svc.id}
                        className="flex items-center justify-between gap-4 py-1 text-xs"
                      >
                        <span className="font-medium text-foreground/90">{svc.label}</span>
                        <StatusDot status={svc.status} />
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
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

                <Reveal variant="clip" delay={100}>
                  <div className="img-frame rounded-3xl aspect-[16/11]">
                    <img
                      src={digitalStudioImg}
                      alt="Software engineers collaborating inside a minimalist white and burgundy digital studio"
                      loading="lazy"
                    />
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
