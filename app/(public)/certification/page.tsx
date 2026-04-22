import { Card } from "@/components/ui/Card";
import { certificationStages, learningTracks } from "@/lib/site-content";

export default function CertificationPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Certification</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Certification is tied to proof, not just attendance.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The platform uses role-based learning paths and staged completion criteria inspired by current enterprise
          certification ecosystems: progression, validation, capstone review, and badge-style recognition.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-4">
        {certificationStages.map((stage) => (
          <Card key={stage.title} className="h-full">
            <h2 className="text-xl font-semibold text-slate-950">{stage.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{stage.description}</p>
          </Card>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {learningTracks.map((track) => (
          <Card key={track.slug}>
            <p className="text-xs uppercase tracking-[0.24em] text-primary-700">{track.category}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">{track.certification}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Earned after successful completion of the {track.title} program, practical validation work, and the final
              capstone review.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-900">Credential focus</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">{track.capstone}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
