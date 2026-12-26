import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, Compass, Loader2 } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { recommendFerexBusiness, type AdvisorResult } from "@/lib/advisor.functions";
import type { EnquiryCategory } from "@/data/defaultContent";

const examples = [
  "I want guidance on applying to a master's program in Poland.",
  "We are a European university exploring education partnerships.",
  "We want to source export-ready products from India.",
  "Our company needs a modern web platform and workflow automation.",
];

function localRouteRequirement(need: string): AdvisorResult {
  const lower = need.toLowerCase();
  const eduScore = [
    "study",
    "university",
    "poland",
    "europe",
    "student",
    "visa",
    "admission",
    "course",
    "degree",
    "master",
    "bachelor",
    "portal",
    "education",
    "college",
    "scholarship",
    "legalization",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  const tradeScore = [
    "import",
    "export",
    "trade",
    "source",
    "sourcing",
    "supplier",
    "buyer",
    "shipment",
    "cargo",
    "wholesale",
    "product",
    "procurement",
    "commercial",
    "logistics",
    "goods",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  const digitalScore = [
    "software",
    "website",
    "web",
    "app",
    "mobile",
    "automation",
    "platform",
    "dashboard",
    "digital",
    "erp",
    "crm",
    "tech",
    "portal",
    "ui",
    "system",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  if (tradeScore > eduScore && tradeScore >= digitalScore && tradeScore > 0) {
    return {
      business: "FEREX Global Trade",
      confidence: tradeScore >= 2 ? "high" : "medium",
      summary:
        "Your requirement best aligns with FEREX Global Trade for cross-border sourcing and commercial scoping.",
      reasoning:
        "Because your enquiry focuses on international products, suppliers, buyers, or commercial trade coordination, our Global Trade vertical is the right contact point.",
      nextSteps: [
        "Define the target product category, quality standards, and preferred origin or destination market.",
        "Note expected commercial volumes and compliance requirements.",
        "Submit your requirement using the Global Trade Enquiries category below.",
      ],
      questionsToPrepare: [
        "Product specifications and target countries",
        "Buyer, supplier, or distribution role",
        "Preferred commercial terms & timeline",
      ],
    };
  }

  if (digitalScore > eduScore && digitalScore > tradeScore && digitalScore > 0) {
    return {
      business: "FEREX Digital",
      confidence: digitalScore >= 2 ? "high" : "medium",
      summary:
        "Your requirement best aligns with FEREX Digital for software platforms and workflow automation.",
      reasoning:
        "Because you are looking to build or improve digital systems, websites, applications, or internal workflows, FEREX Digital can evaluate scope and feasibility.",
      nextSteps: [
        "Outline the current manual workflow or business goal technology should solve.",
        "Identify key user roles (customers, partners, or internal staff).",
        "Submit your brief under the Digital Solutions category below.",
      ],
      questionsToPrepare: [
        "Core features or problem to solve",
        "Existing tools needing integration",
        "Target launch window",
      ],
    };
  }

  return {
    business: "FEREX Education",
    confidence: eduScore >= 2 ? "high" : eduScore === 1 ? "medium" : "low",
    summary:
      eduScore > 0
        ? "Your requirement best aligns with FEREX Education for international study-abroad and institutional support."
        : "Based on the brief provided, we recommend routing this to FEREX Education or selecting General Corporate Enquiries below.",
    reasoning:
      "FEREX Education manages international student guidance, university & course selection, application workflows, documentation, and institutional education partnerships via ferexeducation.com.",
    nextSteps: [
      "Visit ferexeducation.com to review education pathways and the FEREX Student Portal.",
      "Prepare academic background details or institutional collaboration scope.",
      "Submit your enquiry under Education Partnerships or General Corporate Enquiries below.",
    ],
    questionsToPrepare: [
      "Target country or study level (or institution name)",
      "Preferred intake period",
      "Documentation or partnership questions",
    ],
  };
}

function mapToCategory(business: AdvisorResult["business"]): EnquiryCategory {
  if (business === "FEREX Education") return "Education Partnerships";
  if (business === "FEREX Global Trade") return "Global Trade Enquiries";
  return "Digital Solutions";
}

export function FerexAdvisor({
  onSelectCategory,
}: {
  onSelectCategory?: (category: EnquiryCategory) => void;
}) {
  const recommend = useServerFn(recommendFerexBusiness);
  const [need, setNeed] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ data: AdvisorResult; mode: "ai" | "guided" } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 10) {
      setError("Please describe your requirement in at least a few words.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await recommend({ data: { need } });
      if (res.ok) {
        setResult({ data: res.result, mode: "ai" });
      } else {
        setResult({ data: localRouteRequirement(need), mode: "guided" });
      }
    } catch {
      setResult({ data: localRouteRequirement(need), mode: "guided" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="advisor" className="section-space scroll-mt-24 border-y border-border bg-white">
      <div className="container-corporate">
        <div className="advisor-grid">
          <Reveal variant="right">
            <span className="eyebrow">
              <Compass className="size-3.5" /> Division Routing Guide
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Find the right <span className="font-serif-accent text-primary">division</span> in
              seconds.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Describe your requirement in your own words. We will route you to FEREX Education,
              FEREX Global Trade, or FEREX Digital with suggested preparation steps.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => {
                    setNeed(ex);
                    setError(null);
                  }}
                  className="rounded-full border border-border bg-blush/50 px-3.5 py-2 text-left text-xs font-medium text-foreground/80 transition-all hover:border-primary/45 hover:bg-blush hover:text-primary"
                >
                  {ex}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal variant="left" delay={100}>
            <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_24px_70px_-34px_rgba(90,1,34,0.18)] sm:p-8">
              <form onSubmit={submit}>
                <label
                  htmlFor="advisor-need"
                  className="text-xs font-bold uppercase tracking-[0.14em] text-primary"
                >
                  Describe Your Requirement
                </label>
                <textarea
                  id="advisor-need"
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  maxLength={2000}
                  rows={4}
                  placeholder="e.g., We want to explore university partnership opportunities or source commercial goods from India..."
                  className="mt-3 w-full resize-none rounded-2xl border border-border bg-blush/35 p-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white"
                />
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-burgundy-sheen inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <ArrowUpRight className="size-4" />
                    )}
                    {loading ? "Routing requirement…" : "Match My Requirement"}
                  </button>
                  <span className="text-xs text-muted-foreground">
                    Routes across 3 verified group verticals only
                  </span>
                </div>
              </form>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs font-medium text-destructive"
                >
                  {error}
                </p>
              )}

              {result && (
                <div
                  className="mt-7 rounded-2xl border border-primary/15 bg-blush/55 p-5 sm:p-6"
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
                      Recommended Vertical · {result.data.confidence} match
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.62rem] font-semibold text-muted-foreground">
                      {result.mode === "ai" ? "AI-assisted routing" : "Keyword routing guide"}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-primary">
                    {result.data.business}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-foreground">{result.data.summary}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {result.data.reasoning}
                  </p>

                  <div className="mt-5 grid gap-5 border-t border-border/80 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-foreground">
                        Recommended Next Steps
                      </p>
                      <ol className="mt-2.5 space-y-2 text-xs text-muted-foreground">
                        {result.data.nextSteps.map((step, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="font-bold text-primary">0{i + 1}</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-foreground">
                        Useful Details to Prepare
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs text-muted-foreground">
                        {result.data.questionsToPrepare.map((q, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory?.(mapToCategory(result.data.business))}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      Pre-select in Enquiry Form <ArrowRight className="size-3.5" />
                    </a>
                    {result.data.business === "FEREX Education" && (
                      <a
                        href="https://ferexeducation.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-primary"
                      >
                        Visit ferexeducation.com <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
