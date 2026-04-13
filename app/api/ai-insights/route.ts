import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateInsight } from "@/lib/claude";
import { prisma } from "@/lib/prisma";
import { aiInsightSchema } from "@/lib/validators";
import type { DatasetAnalysis } from "@/types/dataset";

const requestLog = new Map<string, number[]>();
const MAX_REQUESTS = 5;
const WINDOW_MS = 60 * 60 * 1000;

function checkRateLimit(key: string) {
  const now = Date.now();
  const requests = (requestLog.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  requestLog.set(key, [...requests, now]);
  return requests.length < MAX_REQUESTS;
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const forwarded = request.headers.get("x-forwarded-for");
    const key = session?.user.id ?? forwarded ?? "anonymous";

    if (!checkRateLimit(key)) {
      return NextResponse.json({ error: "Rate limit reached. Try again later." }, { status: 429 });
    }

    const body = await request.json();
    const parsed = aiInsightSchema.parse(body);
    const analysis: DatasetAnalysis = {
      ...parsed,
      charts: parsed.charts ?? [],
      previewRows: []
    };

    const result = await generateInsight(analysis);

    if (session?.user.id) {
      await prisma.aIUsageLog.create({
        data: {
          userId: session.user.id,
          tokensUsed: result.promptTokens + result.outputTokens,
          promptTokens: result.promptTokens,
          model: result.model
        }
      });
    }

    return NextResponse.json({ insight: result.text, model: result.model });
  } catch (error) {
    console.error("AI insight route failed", error);
    return NextResponse.json({ error: "Unable to generate AI insight." }, { status: 500 });
  }
}
