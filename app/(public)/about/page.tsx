import { Card } from "@/components/ui/Card";
import { admissionsFaq, methodologySteps } from "@/lib/site-content";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">About the academy</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">A professional data-skilling platform with a corporate standard.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Latent Data Solutions is designed as a modern data academy: elegant public positioning, structured student
            onboarding, practical learning labs, certification journeys, and an admin-ready dashboard to manage the
            ecosystem end to end.
          </p>
          <div className="mt-8 grid gap-4">
            {methodologySteps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-slate-200 bg-white/80 p-5">
                <h2 className="text-xl font-semibold text-slate-950">{step.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">What makes it strong</h2>
          <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
            <p>SQL, Excel, Python, and AI tracks built as cohesive learning journeys rather than isolated pages</p>
            <p>Practical lab workflow for hands-on submissions and saved progress</p>
            <p>Google, GitHub, and manual sign-up routes for smoother onboarding</p>
            <p>Admin visibility across learners, enquiries, labs, and certificates</p>
          </div>
          <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">Frequently asked</h3>
            {admissionsFaq.map((item) => (
              <div key={item.question}>
                <p className="font-medium text-slate-950">{item.question}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
