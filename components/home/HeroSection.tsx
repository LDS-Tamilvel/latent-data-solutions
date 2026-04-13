import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-slate-200/80 bg-hero-mesh px-6 py-16 shadow-card md:px-12 md:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <Badge>Corporate analytics consulting</Badge>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-slate-950 md:text-6xl">
            Clear dashboards, precise reporting, and business-ready insights.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Latent Data Solutions helps operations, finance, and leadership teams move from raw exports to polished
            reporting systems with Power BI, automation, and structured analysis.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/projects">
              <Button>
                View projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="secondary">
                Try demo lab
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <Card className="animate-float p-0">
          <div className="rounded-[28px] border-b border-slate-200 px-6 py-4">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">Executive snapshot</div>
            <div className="mt-2 text-xl font-semibold text-slate-950">Boardroom-ready reporting layer</div>
          </div>
          <div className="grid gap-4 p-6">
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Revenue growth", "+18.4%"],
                ["Cycle time", "-27%"],
                ["On-time delivery", "94%"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">{label}</div>
                  <div className="mt-2 text-xl font-semibold text-slate-950">{value}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] border border-primary/10 bg-gradient-to-br from-primary/5 to-secondary/5 p-5">
              <div className="text-sm font-medium text-slate-700">AI insight</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                The strongest operational wins usually come from one or two concentrated drivers. Our demo workflow
                highlights where volume, variance, and data quality point to the next executive action.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
