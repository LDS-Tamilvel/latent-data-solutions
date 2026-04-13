import Anthropic from "@anthropic-ai/sdk";
import type { DatasetAnalysis } from "@/types/dataset";
import { buildFallbackInsight } from "@/lib/analytics";

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

function createPrompt(analysis: DatasetAnalysis) {
  return [
    "You are a senior analytics consultant reviewing an uploaded dataset.",
    "Return concise markdown with these sections: Executive summary, Key signals, Risks, Recommended dashboard pages, Next actions.",
    "Prioritize likely business metric columns, grouping columns, date columns, concentration patterns, and data quality issues.",
    "Do not be generic. Mention actual column names whenever possible.",
    `Dataset summary: ${analysis.summary}`,
    `Rows: ${analysis.rowCount}. Columns: ${analysis.columnCount}.`,
    `Schema: ${analysis.schema
      .map((column) => `${column.name} [${column.type}, completeness ${column.completeness}%]`)
      .join("; ")}`,
    `KPIs: ${analysis.kpis.map((kpi) => `${kpi.label}=${kpi.value}`).join("; ")}`
  ].join("\n");
}

export async function generateInsight(analysis: DatasetAnalysis) {
  if (!anthropic) {
    return {
      text: buildFallbackInsight(analysis),
      model: "local-fallback",
      promptTokens: 0,
      outputTokens: 0
    };
  }

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 700,
    temperature: 0.3,
    messages: [
      {
        role: "user",
        content: createPrompt(analysis)
      }
    ]
  });

  const text = message.content
    .filter((item) => item.type === "text")
    .map((item) => item.text)
    .join("\n")
    .trim();

  return {
    text: text || buildFallbackInsight(analysis),
    model: message.model,
    promptTokens: message.usage.input_tokens,
    outputTokens: message.usage.output_tokens
  };
}
