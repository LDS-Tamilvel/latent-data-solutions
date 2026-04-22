import { DemoLabClient } from "@/components/demo/DemoLabClient";
import { Card } from "@/components/ui/Card";

export default function LabsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-16">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Practice labs</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">A live lab space for real analytical thinking.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Upload a dataset, inspect structure, generate KPIs, request AI-assisted summaries, and save the attempt as
            part of your learning history. This is the academy&apos;s practical layer.
          </p>
        </Card>
        <Card className="bg-gradient-to-br from-primary/5 via-white to-secondary/5">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">How to use it</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <p>1. Upload CSV, XLSX, JSON, or YAML data.</p>
            <p>2. Review structure, KPI candidates, and quick visual summaries.</p>
            <p>3. Generate an AI briefing to simulate analyst interpretation.</p>
            <p>4. Save the session to build a practical record inside the dashboard.</p>
          </div>
        </Card>
      </div>
      <DemoLabClient />
    </div>
  );
}
