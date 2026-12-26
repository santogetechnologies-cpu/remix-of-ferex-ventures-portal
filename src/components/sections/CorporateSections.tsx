import { Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Plus,
  Send,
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
import corridorIndiaImg from "@/assets/generated/corridor-india.jpg";
import corridorPolandImg from "@/assets/generated/corridor-poland.jpg";

export function IdentitySection() {
  const { content } = useSiteContent();

  return (
    <section id="identity" className="section-space scroll-mt-20 bg-white">
      <div className="container-corporate">
        <div className="identity-layout">
          <Reveal variant="right">
            <p className="eyebrow-plain">Who We Are</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              One vision.{" "}
              <span className="font-serif-accent text-primary">Three connected worlds.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              {content.corporate.introduction}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {content.corporate.background}
            </p>
            <blockquote className="mt-8 border-l-2 border-primary pl-5 font-serif-accent text-xl leading-relaxed text-primary">
              &ldquo;{content.corporate.businessPhilosophy}&rdquo;
            </blockquote>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <div className="space-y-4">
              <div className="rounded-3xl bg-primary p-8 text-white">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#F3C4D4]">
                  Vision
                </p>
                <p className="mt-3 font-display text-lg font-medium leading-relaxed text-white/95">
                  {content.corporate.vision}
                </p>
              </div>
              <div className="rounded-3xl bg-blush p-8">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent">
                  Mission
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground/85">
                  {content.corporate.mission}
                </p>
              </div>
              <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                {content.corporate.objectives.map((obj) => (
                  <li key={obj} className="flex gap-2.5 text-xs leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-border/70 pt-14">
          <div className="values-minimal-grid">
            {content.corporate.coreValues.map((value, idx) => (
              <Reveal key={value.title} variant="up" delay={idx * 45}>
                <div className="py-2">
                  <span className="text-[0.68rem] font-bold tracking-[0.18em] text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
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
    <section id="overview" className="section-space scroll-mt-20 border-t border-border/70 bg-white">
      <div className="container-corporate">
        <div className="overview-grid">
          <div>
            <Reveal variant="up">
              <p className="eyebrow-plain">Group Model</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
                Unified strategy across{" "}
                <span className="font-serif-accent text-primary">India &amp; Europe.</span>
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {[
                { label: "Why Established", body: content.corporate.whyEstablished },
                { label: "Operating Structure", body: content.corporate.businessModel },
                { label: "India–Poland Bridge", body: content.corporate.indiaPolandSummary },
                { label: "Growth Horizon", body: content.corporate.growthAmbitions },
              ].map((item, idx) => (
                <Reveal key={item.label} variant="up" delay={idx * 60}>
                  <div className="border-t border-border pt-4">
                    <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-primary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal variant="scale" delay={100}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#420118] via-[#5A0122] to-[#740D33] p-8 text-white">
              <div>
                <p className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-[#F3C4D4]">
                  Growth Phases
                </p>
                <div className="mt-6 space-y-5">
                  {content.corporate.growthStrategy.map((step) => (
                    <div key={step.phase} className="border-b border-white/15 pb-5 last:border-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-xs font-bold text-[#F3C4D4]">
                          {step.phase}
                        </span>
                        <h3 className="font-display text-lg font-bold">{step.title}</h3>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs leading-relaxed text-white/75">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-[0.72rem] text-white/65">
                Shared governance, international orientation, and internal digital infrastructure.
              </p>
            </div>
          </Reveal>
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
      className="section-space scroll-mt-20 border-t border-border/70 bg-white"
    >
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow-plain">International Presence</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                India base. <span className="font-serif-accent text-primary">Poland horizon.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Clear separation between existing offices, active markets, and planned expansion.
            </p>
          </div>
        </Reveal>

        <div className="presence-corridor-grid mt-12">
          <Reveal variant="clip">
            <div className="overflow-hidden rounded-3xl bg-white">
              <div className="img-frame aspect-[16/10] rounded-3xl">
                <img
                  src={corridorIndiaImg}
                  alt="Modern architectural towers in Kerala, India alongside calm backwaters"
                  loading="lazy"
                />
              </div>
              <div className="flex items-baseline justify-between px-1 pt-4">
                <h3 className="font-display text-xl font-bold text-foreground">Kerala, India</h3>
                <span className="text-xs font-semibold text-primary">Registered &amp; Active</span>
              </div>
            </div>
          </Reveal>

          <div className="mx-auto hidden size-12 items-center justify-center rounded-full bg-blush text-primary md:flex">
            <ArrowLeftRight className="size-4" />
          </div>

          <Reveal variant="clip" delay={100}>
            <div className="overflow-hidden rounded-3xl bg-white">
              <div className="img-frame aspect-[16/10] rounded-3xl">
                <img
                  src={corridorPolandImg}
                  alt="Modern Warsaw, Poland business skyline paired with European architecture"
                  loading="lazy"
                />
              </div>
              <div className="flex items-baseline justify-between px-1 pt-4">
                <h3 className="font-display text-xl font-bold text-foreground">Poland</h3>
                <span className="text-xs font-semibold text-accent">Corridor · Planned Office</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="presence-tiers-grid mt-14 border-t border-border/70 pt-10">
          {content.presenceTiers.map((tier, idx) => (
            <Reveal key={tier.id} variant="up" delay={idx * 60}>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-[0.68rem] font-bold tracking-[0.16em] text-accent">
                    {tier.number}
                  </span>
                  <span
                    className={`text-[0.62rem] font-bold uppercase tracking-[0.12em] ${
                      tier.id === "planned" ? "text-muted-foreground" : "text-primary"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  {tier.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {tier.summary}
                </p>
                <div className="mt-4 space-y-2 border-t border-border/60 pt-3">
                  {tier.locations.map((loc) => (
                    <div key={loc.region} className="text-xs">
                      <p className="font-bold text-primary">{loc.region}</p>
                      <p className="text-muted-foreground">{loc.detail}</p>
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
  const [tab, setTab] = useState<"confirmed" | "ongoing">("confirmed");

  const confirmed = content.partners.filter((p) => p.status === "confirmed");
  const ongoing = content.partners.filter((p) => p.status === "ongoing");
  const items = tab === "confirmed" ? confirmed : ongoing;

  return (
    <section
      id="partnerships"
      className="section-space scroll-mt-20 border-t border-border/70 bg-white"
    >
      <div className="container-corporate">
        <div className="partnerships-grid">
          <Reveal variant="clip">
            {meetingImage ? (
              <div className="img-frame rounded-3xl aspect-[16/10]">
                <img
                  src={meetingImage}
                  alt="Executives meeting around a sunlit boardroom table"
                  loading="lazy"
                />
              </div>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-2">
              {PARTNERSHIP_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="rounded-full bg-blush px-3.5 py-1.5 text-xs font-medium text-foreground/85"
                >
                  {category}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <p className="eyebrow-plain">Partnerships</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
              Collaborating with{" "}
              <span className="font-serif-accent text-primary">verified partners.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              We publish only confirmed institutions, suppliers, buyers, and collaborators—never
              unverified logos.
            </p>

            <div className="mt-7 flex gap-5 border-b border-border">
              <button
                type="button"
                onClick={() => setTab("confirmed")}
                className={`border-b-2 pb-3 text-xs font-bold transition-colors ${
                  tab === "confirmed"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Confirmed ({confirmed.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("ongoing")}
                className={`border-b-2 pb-3 text-xs font-bold transition-colors ${
                  tab === "ongoing"
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Ongoing Discussions ({ongoing.length})
              </button>
            </div>

            {items.length === 0 ? (
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {tab === "confirmed"
                  ? "Confirmed partner profiles and official logos are added only after finalized agreements."
                  : "Ongoing institutional and commercial discussions are confidential until formally cleared."}
              </p>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {items.map((partner) => (
                  <div key={partner.id} className="rounded-2xl bg-blush/60 p-4">
                    {partner.logoUrl && (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="mb-2 h-7 object-contain"
                      />
                    )}
                    <p className="font-display text-sm font-bold text-primary">{partner.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {partner.category} · {partner.country}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8">
              <a
                href="#contact"
                onClick={() => onSelectCategory("Business Collaborations")}
                className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white"
              >
                <span>Start a Partnership Dialogue</span>
                <ArrowRight className="size-3.5" />
              </a>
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
      className="section-space scroll-mt-20 border-t border-border/70 bg-white"
    >
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-plain">Leadership</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                Board &amp; <span className="font-serif-accent text-primary">management.</span>
              </h2>
            </div>
            <p className="max-w-xs text-xs text-muted-foreground">
              Verified directors guiding group strategy and oversight.
            </p>
          </div>
        </Reveal>

        <div className="leadership-grid mt-12">
          {content.leadership.map((leader, idx) => (
            <Reveal key={leader.id} variant="up" delay={idx * 70}>
              <article
                className={`flex h-full flex-col rounded-3xl p-7 ${
                  leader.isPlaceholder ? "border border-dashed border-border bg-white" : "bg-blush/55"
                }`}
              >
                <div className="flex items-center gap-4">
                  {leader.photoUrl ? (
                    <img
                      src={leader.photoUrl}
                      alt={leader.name}
                      className="size-14 rounded-full object-cover"
                    />
                  ) : (
                    <div
                      className={`grid size-14 shrink-0 place-items-center rounded-full font-display text-base font-bold ${
                        leader.isPlaceholder
                          ? "border border-primary/25 bg-white text-primary"
                          : "bg-primary text-white"
                      }`}
                    >
                      {leader.isPlaceholder ? <Users className="size-5" /> : initials(leader.name)}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-bold leading-tight text-foreground">
                      {leader.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-primary">{leader.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{leader.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsSection() {
  const { content } = useSiteContent();

  return (
    <section id="news" className="section-space scroll-mt-20 border-t border-border/70 bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <p className="eyebrow-plain">Updates</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Recent <span className="font-serif-accent text-primary">milestones.</span>
          </h2>
        </Reveal>

        <div className="news-grid mt-10">
          {content.news.map((item, idx) => (
            <Reveal key={item.id} variant="up" delay={idx * 60}>
              <article className="h-full border-t border-border pt-5">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-accent">
                  {item.date} · {item.category}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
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
    <section id="contact" className="section-space scroll-mt-20 border-t border-border/70 bg-white">
      <div className="container-corporate">
        <div className="contact-grid">
          <Reveal variant="right">
            <p className="eyebrow-plain">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Let&apos;s start a <span className="font-serif-accent text-primary">conversation.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Choose a department so your enquiry reaches the right team directly.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {ENQUIRY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-primary text-white shadow-sm"
                        : "bg-blush text-foreground/80 hover:text-primary"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 space-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
              <div className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <p>{content.contact.registeredOffice}</p>
              </div>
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
          </Reveal>

          <Reveal variant="left" delay={100}>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl bg-blush/45 p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Name *
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="h-11 rounded-xl border border-border/80 bg-white px-3.5 text-sm font-normal outline-none focus:border-primary"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Organization
                  <input
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or university"
                    className="h-11 rounded-xl border border-border/80 bg-white px-3.5 text-sm font-normal outline-none focus:border-primary"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Email *
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="h-11 rounded-xl border border-border/80 bg-white px-3.5 text-sm font-normal outline-none focus:border-primary"
                  />
                </label>
                <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                  Phone / Country
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 / +48"
                    className="h-11 rounded-xl border border-border/80 bg-white px-3.5 text-sm font-normal outline-none focus:border-primary"
                  />
                </label>
              </div>

              <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                Message *
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Share your ${selectedCategory.toLowerCase()} requirement...`}
                  className="rounded-xl border border-border/80 bg-white p-3.5 text-sm font-normal outline-none focus:border-primary"
                />
              </label>

              <button
                type="submit"
                className="btn-burgundy-sheen inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white"
              >
                <Send className="size-4" />
                <span>Send Enquiry</span>
              </button>

              {submittedId && (
                <p
                  role="status"
                  className="flex items-center gap-2 pt-1 text-xs font-semibold text-primary"
                >
                  <CheckCircle2 className="size-4" />
                  Thank you — your enquiry ({submittedId}) has been received under{" "}
                  {selectedCategory}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function GovernanceSection() {
  const { content } = useSiteContent();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const stat = content.corporate.statutory;

  function copyValue(key: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  }

  const rows = [
    { key: "legal", label: "Legal Name", value: content.corporate.legalName, copy: true },
    { key: "cin", label: "CIN", value: stat.cin, copy: true },
    { key: "date", label: "Incorporated", value: stat.incorporationDate, copy: false },
    { key: "act", label: "Act & Class", value: `${stat.governingAct} · ${stat.companyCategory}`, copy: false },
    { key: "pan", label: "PAN*", value: stat.pan, copy: true },
    { key: "tan", label: "TAN*", value: stat.tan, copy: true },
    { key: "roc", label: "Authority", value: `${stat.rocAuthority} (${stat.registrarName})`, copy: false },
    { key: "gst", label: "GST / IEC", value: `GST: ${stat.gstStatus} · IEC: ${stat.iecStatus}`, copy: false },
    { key: "addr", label: "Registered Office", value: stat.registeredAddress, copy: true },
  ];

  return (
    <section id="governance" className="scroll-mt-24 border-t border-border/70 bg-white py-14">
      <div className="container-corporate">
        <details className="group rounded-3xl border border-border/80 bg-blush/35 px-6 py-5 sm:px-8">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                Corporate Details &amp; Verification
              </p>
              <p className="mt-1 font-display text-base font-bold text-foreground sm:text-lg">
                Statutory records, Certificate of Incorporation &amp; legal notices
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary">
              <span>View Details</span>
              <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>

          <div className="mt-6 border-t border-border pt-6">
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((row) => (
                <div key={row.key} className="rounded-2xl bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[0.64rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      {row.label}
                    </dt>
                    {row.copy && (
                      <button
                        type="button"
                        onClick={() => copyValue(row.key, row.value)}
                        className="text-primary/70 hover:text-primary"
                        aria-label={`Copy ${row.label}`}
                      >
                        {copiedKey === row.key ? (
                          <Check className="size-3.5" />
                        ) : (
                          <Copy className="size-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                  <dd className="mt-1.5 text-xs font-semibold leading-relaxed text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-[0.7rem] leading-relaxed text-muted-foreground">
              *Issued by the Income Tax Department. {stat.disclaimer}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-primary">
              <a
                href={stat.mcaPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Verify on mca.gov.in <ArrowUpRight className="size-3.5" />
              </a>
              <Link to="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:underline">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function FaqAndClosingSection() {
  const { content } = useSiteContent();

  return (
    <>
      <section className="section-space border-t border-border/70 bg-white">
        <div className="container-corporate">
          <div className="advisor-grid items-start">
            <Reveal variant="right">
              <p className="eyebrow-plain">FAQ</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Quick <span className="font-serif-accent text-primary">answers.</span>
              </h2>
            </Reveal>

            <Reveal variant="left" delay={60}>
              <div className="border-t border-border">
                {content.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item group">
                    <summary>
                      <span>{faq.question}</span>
                      <Plus className="size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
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

      <section className="bg-white pb-20 pt-2">
        <div className="container-corporate">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#420118] via-[#5A0122] to-[#780E35] px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
              <div
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-[#F3C4D4]">
                    FEREX Ventures
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                    Ready to work <span className="font-serif-accent text-[#F7D3E0]">together?</span>
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <a
                    href="https://ferexeducation.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/18"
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
