import Link from "next/link";
import { ArrowRight, Bot, DatabaseZap, LayoutDashboard } from "lucide-react";
import { Card } from "@/components/ui/Card";

const services = [
  {
    title: "Power BI Dashboards",
    description: "Design and ship KPI-driven dashboards that executives actually use.",
    icon: LayoutDashboard
  },
  {
    title: "Automation Workflows",
    description: "Reduce manual work with Power Automate, approvals, and recurring reporting flows.",
    icon: Bot
  },
  {
    title: "Data Engineering Support",
    description: "Clean data pipelines, schema design, and analytics-ready models for growth teams.",
    icon: DatabaseZap
  }
];

export function ServicesPreview() {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Core services</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 md:text-4xl">Built for operational clarity</h2>
        </div>
        <Link href="/services" className="hidden items-center gap-2 text-sm text-slate-600 hover:text-slate-950 md:flex">
          View all services
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.title} className="flex h-full flex-col">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 text-primary-700">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-slate-950">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
