import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">About the practice</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Analytics delivery with business context first.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Latent Data Solutions focuses on turning fragmented reporting, manual follow-ups, and hidden process
            bottlenecks into clear dashboards and repeatable automation. The work blends data modeling, Power BI,
            operational reporting, and executive storytelling.
          </p>
        </div>
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Capabilities</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
            <p>Power BI dashboard architecture and stakeholder-ready KPI design</p>
            <p>Power Platform automation for approvals, alerts, and recurring updates</p>
            <p>Data cleanup, schema design, and reporting-layer standardization</p>
            <p>AI-assisted insight generation for quick executive summaries</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
