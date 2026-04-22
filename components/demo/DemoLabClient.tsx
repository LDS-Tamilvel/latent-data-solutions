"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { FileUploader } from "@/components/demo/FileUploader";
import { KPICards } from "@/components/demo/KPICards";
import { InsightSummary } from "@/components/demo/InsightSummary";
import { ChartRenderer } from "@/components/demo/ChartRenderer";
import { DataPreviewTable } from "@/components/demo/DataPreviewTable";
import { AIInsightPanel } from "@/components/demo/AIInsightPanel";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAIInsights } from "@/hooks/useAIInsights";
import { useFileParser } from "@/hooks/useFileParser";

export function DemoLabClient() {
  const { data: session } = useSession();
  const { analysis, error, isParsing, parseFile, reset } = useFileParser();
  const { insight, error: insightError, isLoading, requestInsight, reset: resetInsights } = useAIInsights();
  const [status, setStatus] = useState<string>("");

  const handleFile = async (file: File) => {
    setStatus("");
    resetInsights();
    await parseFile(file);
  };

  const handleInsight = async () => {
    if (!analysis) return;
    const generated = await requestInsight(analysis);
    if (generated) setStatus("Insight ready.");
  };

  const handleSave = async () => {
    if (!analysis) return;

    setStatus("Saving lab...");

    const response = await fetch("/api/demo-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: analysis.fileName,
        fileType: analysis.fileType,
        rowCount: analysis.rowCount,
        columnCount: analysis.columnCount,
        schema: analysis.schema,
        kpis: analysis.kpis,
        chartData: analysis.charts,
        aiInsight: insight || undefined,
        trackSlug: "sql-mastery"
      })
    });

    const payload = (await response.json()) as { message?: string; error?: string };
    setStatus(payload.message || payload.error || "Save completed.");
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <FileUploader onFileSelect={handleFile} isBusy={isParsing} />
        <Card className="bg-gradient-to-br from-primary/5 via-white to-secondary/5">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Live Practice Lab</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-slate-950 md:text-4xl">
            Upload data. Detect key columns. Generate business meaning.
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            The lab focuses on practical analysis: key dimensions, important numeric drivers, likely KPI columns,
            distributions, and business-facing insight summaries based on the structure of your uploaded data.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={handleInsight} disabled={!analysis || isLoading}>
              {isLoading ? "Generating..." : "Generate AI insight"}
            </Button>
            <Button variant="secondary" onClick={handleSave} disabled={!analysis}>
              Save lab
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                reset();
                resetInsights();
                setStatus("");
              }}
            >
              Reset
            </Button>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            {session?.user ? `Signed in as ${session.user.email}` : "Sign in to keep a history of practice labs."}
          </p>
          {(status || error || insightError) && (
            <p className="mt-4 text-sm text-slate-600">{status || error || insightError}</p>
          )}
        </Card>
      </div>

      {analysis && (
        <>
          <KPICards kpis={analysis.kpis} />
          <InsightSummary summary={analysis.summary} schema={analysis.schema} />
          <div className="grid gap-6 xl:grid-cols-2">
            {analysis.charts.map((chart) => (
              <ChartRenderer key={chart.id} chart={chart} />
            ))}
          </div>
          <DataPreviewTable rows={analysis.previewRows} />
        </>
      )}

      {insight && <AIInsightPanel content={insight} />}
    </div>
  );
}
