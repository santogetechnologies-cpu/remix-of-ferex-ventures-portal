import { createServerFn } from "@tanstack/react-start";

export type AdvisorResult = {
  business: "Ferex Education" | "Ferex Global Trade" | "Rimi Frozen" | "Ferex Digital";
  confidence: "high" | "medium" | "low";
  summary: string;
  reasoning: string;
  nextSteps: string[];
  questionsToPrepare: string[];
};

export type AdvisorResponse = { ok: true; result: AdvisorResult } | { ok: false; error: string };

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["business", "confidence", "summary", "reasoning", "nextSteps", "questionsToPrepare"],
  properties: {
    business: { type: "string", enum: ["Ferex Education", "Ferex Global Trade", "Rimi Frozen", "Ferex Digital"] },
    confidence: { type: "string", enum: ["high", "medium", "low"] },
    summary: { type: "string" },
    reasoning: { type: "string" },
    nextSteps: { type: "array", items: { type: "string" } },
    questionsToPrepare: { type: "array", items: { type: "string" } },
  },
};

const instructions = `You are the Ferex Ventures enquiry advisor. Ferex has four businesses:
- Ferex Education: study-abroad counselling, university selection, applications, documentation, admissions, visa guidance.
- Ferex Global Trade: import/export, sourcing, international trade partnerships, market entry.
- Rimi Frozen: frozen food supply and distribution for distributors, wholesalers, retailers, food businesses.
- Ferex Digital: websites, apps, software, automation and digital solutions for businesses.
Read the prospect's need, pick the single best-fit business, and prepare tailored next steps.
Rules: write in plain friendly English, 2nd person. summary: one sentence. reasoning: 1-2 sentences. nextSteps: 3-5 short concrete actions, the last one being to send an enquiry to the Ferex team. questionsToPrepare: 3-4 details the prospect should have ready. Never invent prices, timelines, guarantees or statistics. If the request is unrelated to all four, choose the closest and set confidence low.`;

export const recommendFerexBusiness = createServerFn({ method: "POST" })
  .inputValidator((input: { need: string }) => {
    const need = String(input?.need ?? "").trim();
    if (need.length < 10) throw new Error("Please describe your need in a little more detail.");
    return { need: need.slice(0, 2000) };
  })
  .handler(async ({ data }): Promise<AdvisorResponse> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) return { ok: false, error: "The advisor is not configured yet." };

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        instructions,
        input: [{ role: "user", content: data.need }],
        stream: true,
        store: false,
        reasoning: { effort: "low", summary: "auto" },
        include: ["reasoning.encrypted_content"],
        text: { format: { type: "json_schema", name: "ferex_recommendation", strict: true, schema } },
      }),
    });

    if (!res.ok || !res.body) {
      const body = await res.text().catch(() => "");
      console.error("Advisor gateway error", res.status, body.slice(0, 500));
      if (res.status === 429) return { ok: false, error: "The advisor is busy right now. Please try again in a moment." };
      if (res.status === 402 || res.status === 403) return { ok: false, error: "The advisor is temporarily unavailable. Please use the enquiry form below." };
      return { ok: false, error: "We couldn't prepare a recommendation. Please try again." };
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let text = "";
    let refused = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const frames = buffer.split("\n\n");
      buffer = frames.pop() ?? "";
      for (const frame of frames) {
        for (const line of frame.split("\n")) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            const evt = JSON.parse(payload);
            if (evt.type === "response.output_text.delta") text += evt.delta ?? "";
            if (evt.type === "response.refusal.delta" || evt.type === "response.refusal.done") refused = true;
            if (evt.type === "response.failed" || evt.type === "error") {
              console.error("Advisor stream error", payload.slice(0, 500));
              return { ok: false, error: "We couldn't prepare a recommendation. Please try again." };
            }
          } catch {
            /* ignore partial */
          }
        }
      }
    }

    if (refused || !text) return { ok: false, error: "The advisor couldn't help with that request. Please use the enquiry form below." };
    try {
      return { ok: true, result: JSON.parse(text) as AdvisorResult };
    } catch {
      return { ok: false, error: "We couldn't prepare a recommendation. Please try again." };
    }
  });
