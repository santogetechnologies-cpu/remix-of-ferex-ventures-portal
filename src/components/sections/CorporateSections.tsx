import { Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FileCheck2,
  Globe2,
  Handshake,
  Landmark,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Users,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import {
  ENQUIRY_CATEGORIES,
  PARTNERSHIP_CATEGORIES,
  type EnquiryCategory,
} from "@/data/defaultContent";
import corporateHqImg from "@/assets/generated/corporate-hq.jpg";
import corridorIndiaImg from "@/assets/generated/corridor-india.jpg";
import corridorPolandImg from "@/assets/generated/corridor-poland.jpg";

export function IdentitySection() {
  const { content } = useSiteContent();

  return (
    <section id="identity" className="section-space scroll-mt-24 bg-white">
      <div className="container-corporate">
        <div className="identity-layout">
          <Reveal variant="clip">
            <div className="space-y-4">
              <div className="img-frame relative rounded-3xl border border-border aspect-[16/10]">
                <img
                  src={corporateHqImg}
                  alt="Modern sunlit corporate lobby with white marble floors and deep burgundy seating"
                  loading="lazy"
                />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/40 bg-white/92 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-accent">
                      Official Legal Entity
                    </p>
                    <p className="font-display text-sm font-extrabold text-primary">
                      {content.corporate.legalName}
                    </p>
                  </div>
                  <span className="rounded-full bg-blush px-3 py-1 text-[0.65rem] font-bold text-primary">
                    Est. {content.corporate.statutory.incorporationDate}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-primary/15 bg-primary p-6 text-white">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#F3C4D4]">
                    Corporate Vision
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    {content.corporate.vision}
                  </p>
                </div>
                <div className="rounded-3xl border border-border bg-blush/65 p-6">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                    Corporate Mission
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                    {content.corporate.mission}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <span className="eyebrow">
              <Building2 className="size-3.5" /> 01 · Corporate Identity
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Built on verified{" "}
              <span className="font-serif-accent text-primary">corporate foundations.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {content.corporate.introduction}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {content.corporate.background}
            </p>

            <div className="mt-7 rounded-2xl border border-border bg-white p-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                Business Philosophy
              </p>
              <p className="mt-2 font-serif-accent text-lg leading-relaxed text-primary sm:text-xl">
                &ldquo;{content.corporate.businessPhilosophy}&rdquo;
              </p>
            </div>

            <div className="mt-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-foreground">
                Corporate Objectives
              </p>
              <ul className="mt-3 space-y-2.5">
                {content.corporate.objectives.map((obj) => (
                  <li key={obj} className="flex gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Core Values */}
        <div className="mt-16 border-t border-border pt-14">
          <Reveal variant="up">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow-plain">Core Values</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Principles guiding every cross-border decision.
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                {content.corporate.internationalOrientation}
              </p>
            </div>
          </Reveal>

          <div className="values-grid mt-8">
            {content.corporate.coreValues.map((value, idx) => (
              <Reveal key={value.title} variant="up" delay={idx * 55}>
                <div className="group h-full rounded-3xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_22px_50px_-30px_rgba(90,1,34,0.22)]">
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-accent">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-4 font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OverviewSection() {
  const { content } = useSiteContent();

  return (
    <section id="overview" className="section-space scroll-mt-24 border-y border-border bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="max-w-3xl">
            <span className="eyebrow">
              <Compass className="size-3.5" /> 02 · Company Overview
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
              One unified corporate group,{" "}
              <span className="font-serif-accent text-primary">not three separate silos.</span>
            </h2>
          </div>
        </Reveal>

        <div className="overview-grid mt-12">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                label: "Why Established",
                body: content.corporate.whyEstablished,
              },
              {
                label: "Operating Model",
                body: content.corporate.businessModel,
              },
              {
                label: "India–Poland Connection",
                body: content.corporate.indiaPolandSummary,
              },
              {
                label: "Growth Ambitions",
                body: content.corporate.growthAmbitions,
              },
            ].map((item, idx) => (
              <Reveal key={item.label} variant="up" delay={idx * 70}>
                <div className="h-full rounded-3xl border border-border bg-blush/40 p-6 transition-colors hover:border-primary/30 hover:bg-blush/70">
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-accent">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Unified Corporate Architecture Diagram */}
          <Reveal variant="scale" delay={140}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-primary/20 bg-primary p-7 text-white sm:p-8">
              <div>
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-[#F3C4D4]">
                  Group Operating Architecture
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight">
                  {content.corporate.legalName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  Parent corporate governance · Statutory compliance · Shared international vision ·
                  Internal digital infrastructure
                </p>
              </div>

              <div className="my-7 grid gap-2.5">
                {content.divisions.map((div) => (
                  <a
                    key={div.id}
                    href={`#${div.id}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-sm transition-all hover:bg-white/18"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-white">{div.name}</p>
                      <p className="text-[0.7rem] text-white/70">{div.verticalLabel}</p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-[#F3C4D4] transition-transform group-hover:translate-x-1" />
                  </a>
                ))}
              </div>

              <div className="border-t border-white/15 pt-4 text-[0.7rem] text-white/70">
                Shared capability backbone connecting students, commercial partners, and digital
                clients across India and Europe.
              </div>
            </div>
          </Reveal>
        </div>

        {/* Long-Term Growth Strategy */}
        <div className="mt-14">
          <Reveal variant="up">
            <p className="eyebrow-plain">Long-Term Growth Strategy</p>
          </Reveal>
          <div className="strategy-grid mt-5">
            {content.corporate.growthStrategy.map((step, idx) => (
              <Reveal key={step.phase} variant="up" delay={idx * 80}>
                <div className="relative h-full rounded-3xl border border-border bg-white p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blush px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary">
                      Phase 0{idx + 1} · {step.phase}
                    </span>
                    <Target className="size-4 text-accent" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InternationalPresenceSection() {
  const { content } = useSiteContent();

  return (
    <section
      id="international"
      className="section-space scroll-mt-24 border-y border-border bg-white"
    >
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <Globe2 className="size-3.5" /> 04 · International Presence
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Anchored in India.{" "}
                <span className="font-serif-accent text-primary">Connected to Poland.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              We explicitly distinguish registered corporate offices from operational bases, active
              markets served, and planned future expansion markets.
            </p>
          </div>
        </Reveal>

        {/* India ↔ Poland Visual Corridor */}
        <div className="presence-corridor-grid mt-12">
          <Reveal variant="clip">
            <div className="group overflow-hidden rounded-3xl border border-border bg-white">
              <div className="img-frame aspect-[16/10]">
                <img
                  src={corridorIndiaImg}
                  alt="Modern commercial architecture in Kerala, South India beside lush greenery and backwaters"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-primary px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white">
                    Registered Office &amp; Base
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">IN · Kerala</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">India</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Official corporate seat in Kothamangalam, Ernakulam, Kerala. Core hub for
                  governance, education advisory, digital product work, and trade coordination.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade" delay={100}>
            <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-primary/25 bg-blush text-primary shadow-sm">
              <ArrowLeftRight className="size-5" />
            </div>
          </Reveal>

          <Reveal variant="clip" delay={140}>
            <div className="group overflow-hidden rounded-3xl border border-border bg-white">
              <div className="img-frame aspect-[16/10]">
                <img
                  src={corridorPolandImg}
                  alt="Contemporary Warsaw Poland skyline paired with historic European stone architecture"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-primary/30 bg-blush px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-primary">
                    Active Corridor · Planned Office
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">PL · Europe</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">Poland</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Primary European focus market connecting international student pathways and
                  future bilateral trade exploration. Not currently a registered branch office.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4-Tier Geographic Classification Matrix */}
        <div className="presence-tiers-grid mt-12">
          {content.presenceTiers.map((tier, idx) => (
            <Reveal key={tier.id} variant="up" delay={idx * 70}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 transition-all hover:border-primary/35 hover:shadow-[0_18px_46px_-28px_rgba(90,1,34,0.18)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-accent">
                    {tier.number}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.06em] ${
                      tier.id === "planned"
                        ? "border border-border bg-white text-muted-foreground"
                        : tier.id === "registered"
                          ? "bg-primary text-white"
                          : "bg-blush text-primary"
                    }`}
                  >
                    {tier.id === "planned"
                      ? "Planned"
                      : tier.id === "registered"
                        ? "Verified"
                        : "Active"}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
                  {tier.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{tier.summary}</p>
                <div className="mt-auto space-y-3 border-t border-border pt-4">
                  {tier.locations.map((loc) => (
                    <div key={loc.region} className="text-xs">
                      <p className="font-bold text-primary">{loc.region}</p>
                      <p className="mt-0.5 leading-relaxed text-muted-foreground">{loc.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnershipsSection({
  onSelectCategory,
  meetingImage,
}: {
  onSelectCategory: (category: EnquiryCategory) => void;
  meetingImage?: string;
}) {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState<"confirmed" | "ongoing">("confirmed");

  const confirmedPartners = content.partners.filter((p) => p.status === "confirmed");
  const ongoingPartners = content.partners.filter((p) => p.status === "ongoing");
  const visiblePartners = filter === "confirmed" ? confirmedPartners : ongoingPartners;

  return (
    <section id="partnerships" className="section-space scroll-mt-24 bg-white">
      <div className="container-corporate">
        <div className="partnerships-grid">
          <Reveal variant="right">
            <span className="eyebrow">
              <Handshake className="size-3.5" /> 05 · Corporate Partnerships
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
              Verified relationships.{" "}
              <span className="font-serif-accent text-primary">Transparent status.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We publish only verified partner names and official logos—clearly separating confirmed
              agreements from ongoing discussions.
            </p>

            {meetingImage && (
              <div className="img-frame mt-7 rounded-3xl border border-border aspect-[16/10]">
                <img
                  src={meetingImage}
                  alt="International corporate partners in discussion around a sunlit glass boardroom table"
                  loading="lazy"
                />
              </div>
            )}

            <div className="partnership-category-grid mt-7">
              {PARTNERSHIP_CATEGORIES.map((category, idx) => (
                <div
                  key={category}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-blush/45 px-4 py-3 text-xs font-semibold text-foreground"
                >
                  <span className="font-display text-[0.68rem] font-bold text-accent">
                    0{idx + 1}
                  </span>
                  <span>{category}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={() => onSelectCategory("Business Collaborations")}
                className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
              >
                <span>Propose a Partnership</span>
                <ArrowRight className="size-3.5" />
              </a>
              <Link
                to="/admin"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-white px-5 text-xs font-semibold text-primary hover:border-primary/45 hover:bg-blush"
              >
                <SlidersHorizontal className="size-3.5" />
                <span>Manage Partner Registry</span>
              </Link>
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_22px_60px_-34px_rgba(90,1,34,0.16)] sm:p-8">
              <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
                <button
                  type="button"
                  onClick={() => setFilter("confirmed")}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    filter === "confirmed"
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-white text-muted-foreground hover:text-primary"
                  }`}
                >
                  Confirmed Agreements ({confirmedPartners.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("ongoing")}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    filter === "ongoing"
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-white text-muted-foreground hover:text-primary"
                  }`}
                >
                  Ongoing Discussions ({ongoingPartners.length})
                </button>
              </div>

              {visiblePartners.length === 0 ? (
                <div className="py-12 text-center">
                  <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-blush text-primary">
                    <Handshake className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {filter === "confirmed"
                      ? "No Confirmed Partner Logos Published Yet"
                      : "No Ongoing Discussions Listed Publicly"}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                    To uphold strict corporate accuracy, FEREX Ventures never displays unverified
                    logos or invented affiliations. Management publishes approved partner entries
                    directly via the{" "}
                    <Link to="/admin" className="font-semibold text-primary underline">
                      Management Content Portal
                    </Link>{" "}
                    once written agreements or disclosures are cleared.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {visiblePartners.map((partner) => (
                    <div
                      key={partner.id}
                      className="rounded-2xl border border-border bg-blush/35 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {partner.logoUrl ? (
                          <img
                            src={partner.logoUrl}
                            alt={`${partner.name} logo`}
                            className="h-8 max-w-[120px] object-contain"
                          />
                        ) : (
                          <span className="font-display text-sm font-bold text-primary">
                            {partner.name}
                          </span>
                        )}
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.6rem] font-bold uppercase text-accent">
                          {partner.country}
                        </span>
                      </div>
                      {partner.logoUrl && (
                        <p className="mt-2 font-display text-sm font-bold text-foreground">
                          {partner.name}
                        </p>
                      )}
                      <p className="mt-1 text-[0.68rem] font-semibold text-muted-foreground">
                        {partner.category}
                      </p>
                      {partner.description && (
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {partner.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  const { content } = useSiteContent();

  function initials(name: string) {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] ?? "")
      .join("")
      .toUpperCase();
  }

  return (
    <section
      id="leadership"
      className="section-space scroll-mt-24 border-y border-border bg-white"
    >
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">
                <Users className="size-3.5" /> 06 · Leadership &amp; Management
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Accountable <span className="font-serif-accent text-primary">stewardship.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Board directors sourced from official Ministry of Corporate Affairs records. Approved
              executive photographs and biographies are maintained inside the Management Portal.
            </p>
          </div>
        </Reveal>

        <div className="leadership-grid mt-12">
          {content.leadership.map((leader, idx) => (
            <Reveal key={leader.id} variant="up" delay={idx * 80}>
              <article
                className={`flex h-full flex-col rounded-3xl border p-7 transition-all hover:-translate-y-1 ${
                  leader.isPlaceholder
                    ? "border-dashed border-primary/35 bg-blush/35"
                    : "border-border bg-white shadow-[0_20px_54px_-34px_rgba(90,1,34,0.16)]"
                }`}
              >
                <div className="flex items-center gap-4">
                  {leader.photoUrl ? (
                    <img
                      src={leader.photoUrl}
                      alt={leader.name}
                      className="size-16 rounded-2xl border border-border object-cover"
                    />
                  ) : (
                    <div
                      className={`grid size-16 shrink-0 place-items-center rounded-2xl font-display text-xl font-extrabold ${
                        leader.isPlaceholder
                          ? "border border-primary/25 bg-white text-primary"
                          : "bg-primary text-white"
                      }`}
                    >
                      {leader.isPlaceholder ? <Users className="size-6" /> : initials(leader.name)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-accent">
                      {leader.role}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-foreground">
                      {leader.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-xs font-semibold text-primary">{leader.division}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{leader.bio}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {leader.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-white px-2.5 py-1 text-[0.66rem] font-medium text-foreground/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto border-t border-border pt-4 text-[0.66rem] font-semibold text-muted-foreground">
                  Source: <span className="text-primary">{leader.verifiedSource}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GovernanceSection() {
  const { content } = useSiteContent();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function copyValue(key: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  }

  const stat = content.corporate.statutory;

  const statutoryRows = [
    { key: "legal", label: "Full Legal Name", value: content.corporate.legalName, copyable: true },
    { key: "cin", label: "Corporate Identity Number (CIN)", value: stat.cin, copyable: true },
    { key: "date", label: "Date of Incorporation", value: stat.incorporationDate, copyable: false },
    { key: "act", label: "Governing Act & Class", value: `${stat.governingAct} · ${stat.companyCategory}`, copyable: false },
    { key: "pan", label: "Permanent Account Number (PAN)", value: `${stat.pan}*`, copyable: true },
    { key: "tan", label: "Tax Deduction Account Number (TAN)", value: `${stat.tan}*`, copyable: true },
    { key: "roc", label: "Issuing Authority", value: `${stat.rocAuthority} — ${stat.registrarName}`, copyable: false },
    { key: "gst", label: "GST Registration", value: stat.gstStatus, copyable: false },
    { key: "iec", label: "IEC Registration", value: stat.iecStatus, copyable: false },
    { key: "addr", label: "Registered Office (RoC Record)", value: stat.registeredAddress, copyable: true },
  ];

  return (
    <section id="governance" className="section-space scroll-mt-24 bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="max-w-3xl">
            <span className="eyebrow">
              <FileCheck2 className="size-3.5" /> 08 · Corporate Documentation &amp; Trust
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
              Statutory records,{" "}
              <span className="font-serif-accent text-primary">openly verifiable.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Published directly from the Certificate of Incorporation issued by the Central
              Registration Centre, Ministry of Corporate Affairs, Government of India.
            </p>
          </div>
        </Reveal>

        <div className="governance-grid mt-12">
          <Reveal variant="up">
            <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-[0_24px_64px_-34px_rgba(90,1,34,0.16)]">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-primary px-6 py-5 text-white">
                <div className="flex items-center gap-3">
                  <Landmark className="size-5 text-[#F3C4D4]" />
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#F3C4D4]">
                      Certificate of Incorporation Summary
                    </p>
                    <p className="font-display text-sm font-bold sm:text-base">
                      Government of India · Ministry of Corporate Affairs
                    </p>
                  </div>
                </div>
                <a
                  href={stat.mcaPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white/14 px-3.5 py-1.5 text-[0.68rem] font-semibold text-white transition-colors hover:bg-white/24"
                >
                  Verify on mca.gov.in <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <dl className="divide-y divide-border">
                {statutoryRows.map((row) => (
                  <div
                    key={row.key}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[240px_minmax(0,1fr)_auto] sm:items-center sm:gap-4"
                  >
                    <dt className="text-[0.72rem] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-semibold text-foreground">{row.value}</dd>
                    {row.copyable && (
                      <button
                        type="button"
                        onClick={() => copyValue(row.key, row.value.replace("*", ""))}
                        className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-blush px-2.5 py-1 text-[0.65rem] font-semibold text-primary hover:border-primary/40"
                        aria-label={`Copy ${row.label}`}
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check className="size-3" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" /> Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </dl>
              <p className="border-t border-border bg-blush/45 px-6 py-3 text-[0.68rem] text-muted-foreground">
                *PAN and TAN as issued by the Income Tax Department, reflected on the Certificate of
                Incorporation.
              </p>
            </div>
          </Reveal>

          <Reveal variant="left" delay={120}>
            <div className="space-y-4">
              <div className="rounded-3xl border border-primary/20 bg-blush/55 p-6">
                <div className="flex items-center gap-2 text-primary">
                  <ShieldCheck className="size-5" />
                  <h3 className="font-display text-lg font-bold">Statutory Disclaimer</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {stat.disclaimer}
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-white p-6">
                <h3 className="font-display text-base font-bold text-foreground">
                  Responsible Disclosure Policy
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  We intentionally omit confidential internal filings, personal identity documents,
                  private shareholder records, and unverified registration numbers from the public
                  website.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    to="/privacy"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-blush px-4 py-2 text-xs font-semibold text-primary hover:border-primary/40"
                  >
                    Privacy Policy <ArrowUpRight className="size-3.5" />
                  </Link>
                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-primary hover:border-primary/40"
                  >
                    Terms &amp; Conditions <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function NewsSection() {
  const { content } = useSiteContent();

  return (
    <section id="news" className="section-space scroll-mt-24 border-y border-border bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">
                <Newspaper className="size-3.5" /> News &amp; Announcements
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Verified group <span className="font-serif-accent text-primary">milestones.</span>
              </h2>
            </div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              Update in CMS Portal <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="news-grid mt-10">
          {content.news.map((item, idx) => (
            <Reveal key={item.id} variant="up" delay={idx * 70}>
              <article className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 transition-all hover:border-primary/35 hover:shadow-[0_18px_46px_-28px_rgba(90,1,34,0.16)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blush px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-primary">
                    {item.category}
                  </span>
                  <span className="text-[0.68rem] font-medium text-muted-foreground">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  selectedCategory,
  onSelectCategory,
}: {
  selectedCategory: EnquiryCategory;
  onSelectCategory: (category: EnquiryCategory) => void;
}) {
  const { content, addEnquiry } = useSiteContent();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const record = addEnquiry({
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: country.trim(),
      category: selectedCategory,
      message: message.trim(),
    });
    setSubmittedId(record.id);
    setName("");
    setOrganization("");
    setEmail("");
    setPhone("");
    setCountry("");
    setMessage("");
  }

  return (
    <section id="contact" className="section-space scroll-mt-24 bg-white">
      <div className="container-corporate">
        <div className="contact-grid">
          <Reveal variant="right">
            <span className="eyebrow">
              <Mail className="size-3.5" /> 07 · Corporate Contact
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-5xl">
              Route your enquiry to the{" "}
              <span className="font-serif-accent text-primary">right desk.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Select an enquiry category below so your message reaches the appropriate corporate,
              education, trade, or digital team.
            </p>

            <div className="mt-7 grid gap-2">
              {ENQUIRY_CATEGORIES.map((category, idx) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-xs font-bold transition-all ${
                      active
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-border bg-white text-foreground hover:border-primary/40 hover:bg-blush"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={active ? "text-[#F3C4D4]" : "text-accent"}>
                        0{idx + 1}
                      </span>
                      <span>{category}</span>
                    </span>
                    <ArrowRight className={`size-4 ${active ? "text-white" : "text-primary/50"}`} />
                  </button>
                );
              })}
            </div>

            <div className="mt-7 space-y-3 rounded-3xl border border-border bg-blush/45 p-5 text-xs">
              <div className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-bold text-foreground">Registered Office (India)</p>
                  <p className="mt-0.5 leading-relaxed text-muted-foreground">
                    {content.contact.registeredOffice}
                  </p>
                </div>
              </div>

              {(content.contact.corporateEmail || content.contact.phone) ? (
                <div className="space-y-1.5 border-t border-border/80 pt-3">
                  {content.contact.corporateEmail && (
                    <p className="flex items-center gap-2 font-semibold text-primary">
                      <Mail className="size-3.5" />
                      <a href={`mailto:${content.contact.corporateEmail}`}>
                        {content.contact.corporateEmail}
                      </a>
                    </p>
                  )}
                  {content.contact.phone && (
                    <p className="flex items-center gap-2 font-semibold text-primary">
                      <Phone className="size-3.5" />
                      <a href={`tel:${content.contact.phone}`}>{content.contact.phone}</a>
                    </p>
                  )}
                </div>
              ) : (
                <p className="border-t border-border/80 pt-3 leading-relaxed text-muted-foreground">
                  Official corporate email and verified telephone numbers can be entered anytime via
                  the{" "}
                  <Link to="/admin" className="font-semibold text-primary underline">
                    Management Portal
                  </Link>
                  .
                </p>
              )}
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border border-border bg-white p-6 shadow-[0_26px_70px_-34px_rgba(90,1,34,0.18)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                    Active Enquiry Category
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-primary">
                    {selectedCategory}
                  </p>
                </div>
                <span className="rounded-full bg-blush px-3 py-1 text-[0.62rem] font-semibold text-primary">
                  Saved to CMS Inbox
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Full Name *
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Organization / Institution
                  <input
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or university"
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Email Address *
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Phone / WhatsApp
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 / +48 ..."
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Enquiry Category
                  <select
                    value={selectedCategory}
                    onChange={(e) => onSelectCategory(e.target.value as EnquiryCategory)}
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  >
                    {ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Country / Region
                  <input
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g., India, Poland"
                    className="h-11 rounded-xl border border-border bg-blush/30 px-3.5 text-sm font-normal outline-none transition-colors focus:border-primary focus:bg-white"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                Enquiry Details *
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how our division can assist you. Please avoid sending sensitive ID numbers or confidential records."
                  className="rounded-xl border border-border bg-blush/30 p-3.5 text-sm font-normal leading-relaxed outline-none transition-colors focus:border-primary focus:bg-white"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="btn-burgundy-sheen inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white"
                >
                  <Send className="size-4" />
                  <span>Submit Enquiry</span>
                </button>
                <span className="text-[0.7rem] text-muted-foreground">
                  Reviewed inside the{" "}
                  <Link to="/admin" className="font-semibold text-primary hover:underline">
                    Management Portal
                  </Link>
                </span>
              </div>

              {submittedId && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-primary/25 bg-blush p-4 text-xs text-primary"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                  <div>
                    <p className="font-bold">Enquiry recorded (Ref: {submittedId})</p>
                    <p className="mt-0.5 text-muted-foreground">
                      Your message has been logged in the Management Portal Enquiries Inbox under{" "}
                      <strong>{selectedCategory}</strong>.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FaqAndClosingSection() {
  const { content } = useSiteContent();

  return (
    <>
      <section className="section-space border-t border-border bg-white">
        <div className="container-corporate">
          <div className="advisor-grid items-start">
            <Reveal variant="right">
              <span className="eyebrow">Frequently Asked Questions</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                Clear answers, <span className="font-serif-accent text-primary">no ambiguity.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Key facts covering our corporate structure, three divisions, India–Poland
                orientation, and statutory transparency.
              </p>
            </Reveal>

            <Reveal variant="left" delay={80}>
              <div className="border-t border-border">
                {content.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item group">
                    <summary>
                      <span>{faq.question}</span>
                      <Plus className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 pt-4">
        <div className="container-corporate">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#420118] via-[#5A0122] to-[#780E35] px-7 py-14 text-white shadow-[0_34px_80px_-34px_rgba(90,1,34,0.45)] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
              <div
                className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-white/12"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-28 left-1/3 size-96 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#F3C4D4]">
                    {content.corporate.legalName}
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl">
                    Ready to connect across{" "}
                    <span className="font-serif-accent text-[#F7D3E0]">
                      Education, Trade, or Digital?
                    </span>
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                    Speak directly with the right division regarding international university
                    partnerships, cross-border sourcing enquiries, or custom software systems.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <a
                    href="https://ferexeducation.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/18"
                  >
                    <span>ferexeducation.com</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
