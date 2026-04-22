import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { MetricsBar } from "@/components/home/MetricsBar";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CTABanner } from "@/components/home/CTABanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { certificationStages, leadershipOutcomes, methodologySteps } from "@/lib/site-content";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-8 md:space-y-20 md:py-12">
      <HeroSection />
      <MetricsBar />
      <ServicesPreview />
      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-slate-950 text-white">
          <Badge className="border-white/10 bg-white/10 text-white">Unique academy layer</Badge>
          <h2 className="mt-5 font-display text-3xl font-bold md:text-4xl">Signal Rooms turn theory into delivery muscle.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Instead of ending with passive lessons, the platform moves learners into practical analysis rooms where
            they inspect data, extract patterns, write summaries, and save their progress like working analysts.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            {leadershipOutcomes.map((outcome) => (
              <p key={outcome}>{outcome}</p>
            ))}
          </div>
          <Link href="/labs" className="mt-8 inline-flex">
            <Button variant="secondary">Try the lab workflow</Button>
          </Link>
        </Card>
        <div className="grid gap-6">
          <Card>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Methodology</p>
            <div className="mt-5 space-y-4">
              {methodologySteps.map((step) => (
                <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-lg font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Certification flow</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {certificationStages.map((stage) => (
                <div key={stage.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-950">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{stage.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
      <CTABanner />
    </div>
  );
}
