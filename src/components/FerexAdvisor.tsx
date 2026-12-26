import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { recommendFerexBusiness, type AdvisorResult } from "@/lib/advisor.functions";
import type { EnquiryCategory } from "@/data/defaultContent";

const examples = [
  "Study a master's in Poland",
  "University partnership",
  "Source goods from India",
  "Web platform & automation",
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
    "education",
    "college",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  const tradeScore = [
    "import",
    "export",
    "trade",
    "source",
    "sourcing",
    "supplier",
    "buyer",
    "goods",
    "wholesale",
    "logistics",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  const digitalScore = [
    "software",
    "website",
    "web",
    "app",
    "automation",
    "platform",
    "digital",
    "erp",
    "crm",
    "portal",
  ].reduce((s, kw) => s + (lower.includes(kw) ? 1 : 0), 0);

  if (tradeScore > eduScore && tradeScore >= digitalScore && tradeScore > 0) {
    return {
      business: "FEREX Global Trade",
      confidence: tradeScore >= 2 ? "high" : "medium",
      summary: "Best match for cross-border sourcing and commercial enquiries.",
      reasoning: "Routes directly to our Global Trade desk.",
      nextSteps: ["Share product & target market", "Submit via Global Trade Enquiries"],
      questionsToPrepare: ["Product category", "Origin / destination"],
    };
  }

  if (digitalScore > eduScore && digitalScore > tradeScore && digitalScore > 0) {
    return {
      business: "FEREX Digital",
      confidence: digitalScore >= 2 ? "high" : "medium",
      summary: "Best match for software, websites, and workflow automation.",
      reasoning: "Routes directly to our Digital team.",
      nextSteps: ["Outline your goal or workflow", "Submit via Digital Solutions"],
      questionsToPrepare: ["Key features", "Target timeline"],
    };
  }

  return {
    business: "FEREX Education",
    confidence: eduScore > 0 ? "high" : "low",
    summary: "Best match for study-abroad pathways and institutional partnerships.",
    reasoning: "Supported through ferexeducation.com and the FEREX Student Portal.",
    nextSteps: ["Explore ferexeducation.com", "Submit via Education Partnerships"],
    questionsToPrepare: ["Study level or institution", "Preferred intake"],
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
  const [result, setResult] = useState<AdvisorResult | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 6) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await recommend({ data: { need } });
      setResult(res.ok ? res.result : localRouteRequirement(need));
    } catch {
      setResult(localRouteRequirement(need));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="advisor" className="section-space scroll-mt-20 border-t border-border/70 bg-white">
      <div className="container-corporate">
        <Reveal variant="up">
          <div className="rounded-3xl bg-blush/50 p-7 sm:p-10 lg:p-12">
            <div className="advisor-grid">
              <div>
                <p className="eyebrow-plain">Quick Router</p>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Not sure where to <span className="font-serif-accent text-primary">start?</span>
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {examples.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => setNeed(ex)}
                      className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="advisor-need"
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                    placeholder="Briefly describe what you need..."
                    className="h-12 flex-1 rounded-full border border-border/80 bg-white px-5 text-sm outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-burgundy-sheen inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-white disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <ArrowUpRight className="size-4" />
                    )}
                    <span>Match Division</span>
                  </button>
                </form>

                {result && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5">
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-accent">
                        Recommended
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-primary">
                        {result.business}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{result.summary}</p>
                    </div>
                    <a
                      href="#contact"
                      onClick={() => onSelectCategory?.(mapToCategory(result.business))}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      Go to Enquiry <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
