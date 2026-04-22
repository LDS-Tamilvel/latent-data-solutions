import { Card } from "@/components/ui/Card";
import { learningTracks } from "@/lib/site-content";

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Programs</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Four flagship tracks for modern data capability.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Each program combines structured lessons, tool-specific labs, a final capstone, and a certification outcome
          designed for individual learners, training cohorts, and internal academies.
        </p>
      </div>
      <div className="mt-12 grid gap-8">
        {learningTracks.map((track) => (
          <Card key={track.slug}>
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-primary-700">{track.category}</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950">{track.title}</h2>
                <p className="mt-4 text-sm font-medium text-slate-700">{track.tagline}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{track.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[track.duration, track.level, track.certification].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Modules</h3>
                  <div className="mt-4 space-y-3">
                    {track.modules.map((module) => (
                      <div key={module} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                        {module}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Outcomes</h3>
                  <div className="mt-4 space-y-3">
                    {track.outcomes.map((outcome) => (
                      <div key={outcome} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                        {outcome}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl border border-primary/10 bg-primary/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-primary-700">Capstone brief</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{track.capstone}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
