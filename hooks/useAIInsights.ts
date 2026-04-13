"use client";

import { useState } from "react";
import type { DatasetAnalysis } from "@/types/dataset";

export function useAIInsights() {
  const [insight, setInsight] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const requestInsight = async (analysis: DatasetAnalysis) => {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(analysis)
      });

      const payload = (await response.json()) as { insight?: string; error?: string };

      if (!response.ok || !payload.insight) {
        throw new Error(payload.error || "Unable to generate insight.");
      }

      setInsight(payload.insight);
      setIsLoading(false);
      return payload.insight;
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Unable to generate insight.";
      setError(message);
      setIsLoading(false);
      return null;
    }
  };

  return {
    insight,
    error,
    isLoading,
    requestInsight,
    reset: () => {
      setInsight("");
      setError("");
    }
  };
}
