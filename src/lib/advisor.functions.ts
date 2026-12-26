import { createServerFn } from "@tanstack/react-start";

export type AdvisorResult = {
  business: "FEREX Education" | "FEREX Global Trade" | "FEREX Digital";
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
    business: {
      type: "string",
      enum: ["FEREX Education", "FEREX Global Trade", "FEREX Digital"],
    },
    confidence: { type: "string", enum: ["high", "medium", "low"] },
    summary: { type: "string" },
    reasoning: { type: "string" },
    nextSteps: { type: "array", items: { type: "string" } },
    questionsToPrepare: { type: "array", items: { type: "string" } },
  },
};

const instructions = `You are the FEREX VENTURES PRIVATE LIMITED enquiry routing advisor. FEREX Ventures operates strictly three business divisions:
- FEREX Education (https://ferexeducation.com/): international education consultancy, study-abroad guidance, university & course selection, student application support, documentation & visa guidance, pre-departure & post-arrival support, FEREX Student Portal.
- FEREX Global Trade: international import/export scoping, global sourcing, supplier & buyer relationships, cross-border commercial coordination (clearly noting operational rollout is phased alongside applicable statutory registrations).
- FEREX Digital: software development, digital products & web platforms, web/app development, business workflow automation, technology solutions & digital transformation.
Read the visitor's requirement, select the single best-fit division, and outline practical next steps.
Rules: plain professional English, 2nd person. summary: one concise sentence. reasoning: 1-2 sentences. nextSteps: 3-4 concrete actions ending with submitting an enquiry to the FEREX Ventures team. questionsToPrepare: 3-4 details to prepare. Never invent prices, timelines, licenses, guarantees, university names, or statistics. If unrelated to all three, choose the closest and set confidence to low.`;

export const recommendFerexBusiness = createServerFn({ method: "POST" })
  .inputValidator((input: { need: string }) => {
    const need = String(input?.need ?? "").trim();
    if (need.length < 10)
      throw new Error("Please describe your requirement in a little more detail.");
    return { need: need.slice(0, 2000) };
  })
  .handler(async ({ data }): Promise<AdvisorResponse> => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { ok: false, error: "UNCONFIGURED" };

    const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
        "X-Lovable-AIG-SDK": "fetch",
      },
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
      if (res.status === 429)
        return {
          ok: false,
          error: "The routing advisor is busy right now. Please try again shortly.",
        };
      return { ok: false, error: "UNCONFIGURED" };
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
            if (evt.type === "response.refusal.delta" || evt.type === "response.refusal.done")
              refused = true;
            if (evt.type === "response.failed" || evt.type === "error") {
              console.error("Advisor stream error", payload.slice(0, 500));
              return { ok: false, error: "UNCONFIGURED" };
            }
          } catch {
            /* ignore partial chunk */
          }
        }
      }
    }

    if (refused || !text) return { ok: false, error: "UNCONFIGURED" };
    try {
      return { ok: true, result: JSON.parse(text) as AdvisorResult };
    } catch {
      return { ok: false, error: "UNCONFIGURED" };
    }
  });
