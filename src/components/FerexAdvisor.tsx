import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { recommendFerexBusiness, type AdvisorResult } from "@/lib/advisor.functions";

const examples = [
  "I want to study a master's in data science in Canada next year.",
  "We run a grocery chain and need a steady supplier of frozen snacks.",
  "I'm looking to import industrial packaging from overseas.",
  "Our clinic needs an online booking system and a new website.",
];

export function FerexAdvisor() {
  const recommend = useServerFn(recommendFerexBusiness);
  const [need, setNeed] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorResult | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 10) return setError("Please describe your need in a little more detail.");
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await recommend({ data: { need } });
      if (res.ok) setResult(res.result);
      else setError(res.error);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="advisor" className="scroll-mt-20 border-y border-border bg-secondary py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
        <div>
          <p className="section-label">Ferex Advisor</p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-none lg:text-6xl">Not sure where to start?</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Describe what you need in your own words. We'll point you to the right Ferex business and prepare your next steps.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button key={ex} type="button" onClick={() => setNeed(ex)} className="rounded-full border border-border bg-background px-4 py-2 text-left text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm lg:p-8">
          <form onSubmit={submit}>
            <label htmlFor="advisor-need" className="text-sm font-semibold">Your requirement</label>
            <textarea id="advisor-need" value={need} onChange={(e) => setNeed(e.target.value)} maxLength={2000} rows={5} placeholder="e.g. I'm a retailer looking for frozen food supply in my city…" className="mt-3 w-full resize-none rounded-xl border border-input bg-background p-4 text-base outline-none focus:border-primary focus:ring-2 focus:ring-ring/30" />
            <button type="submit" disabled={loading} className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">
              {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowUpRight className="size-4" />}
              {loading ? "Preparing your recommendation…" : "Get my recommendation"}
            </button>
          </form>

          {error && <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{error}</p>}

          {result && (
            <div className="mt-8 border-t border-border pt-8" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Recommended for you · {result.confidence} match</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-primary">{result.business}</h3>
              <p className="mt-3 text-lg">{result.summary}</p>
              <p className="mt-2 text-sm text-muted-foreground">{result.reasoning}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold">Your next steps</h4>
                  <ol className="mt-3 space-y-2 text-sm">
                    {result.nextSteps.map((s, i) => (
                      <li key={i} className="flex gap-3"><span className="font-display font-semibold text-primary">0{i + 1}</span><span>{s}</span></li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Have these ready</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {result.questionsToPrepare.map((q, i) => <li key={i}>— {q}</li>)}
                  </ul>
                </div>
              </div>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">Send this enquiry to {result.business} <ArrowUpRight className="size-4" /></a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
