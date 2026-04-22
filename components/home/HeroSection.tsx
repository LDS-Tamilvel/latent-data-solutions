import Link from "next/link";
import { ArrowRight, Award, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { learningTracks } from "@/lib/site-content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-slate-200/80 bg-hero-mesh px-6 py-16 shadow-card md:px-12 md:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <Badge>Corporate data academy</Badge>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-slate-950 md:text-6xl">
            Learn SQL, Excel, Python, and AI with practical depth and professional polish.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Latent Data Solutions Academy is built for serious upskilling: structured learning paths, hands-on labs,
            capstone briefs, and certification-ready progress for individuals and teams.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/programs">
              <Button>
                Explore programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/labs">
              <Button variant="secondary">
                Enter practice lab
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <Card className="animate-float p-0">
          <div className="rounded-[28px] border-b border-slate-200 px-6 py-4">
            <div className="text-sm uppercase tracking-[0.24em] text-slate-500">Academy snapshot</div>
            <div className="mt-2 text-xl font-semibold text-slate-950">Track structure built for real capability</div>
          </div>
          <div className="grid gap-4 p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {learningTracks.map((track) => (
                <div key={track.slug} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{track.category}</div>
                  <div className="mt-2 text-base font-semibold text-slate-950">{track.title}</div>
                  <div className="mt-2 text-sm text-slate-600">{track.duration}</div>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] border border-primary/10 bg-gradient-to-br from-primary/5 to-secondary/5 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Award className="h-4 w-4 text-primary-700" />
                Certification path
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Each learner progresses through lessons, practical validation, a capstone challenge, and a track-based
                digital credential that can support hiring, promotion, or internal enablement.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
