import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { learningTracks } from "@/lib/site-content";

export function ServicesPreview() {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Learning tracks</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 md:text-4xl">Structured around tools employers actually expect</h2>
        </div>
        <Link href="/programs" className="hidden items-center gap-2 text-sm text-slate-600 hover:text-slate-950 md:flex">
          View all programs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {learningTracks.map((track) => {
          return (
            <Card key={track.slug} className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-primary-700">{track.category}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">{track.title}</h3>
                </div>
                <span className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">
                  {track.duration}
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-700">{track.tagline}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{track.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {track.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-xs font-medium text-primary-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
