const metrics = [
  { label: "Years of analytics delivery", value: "5+" },
  { label: "Dashboards built", value: "50+" },
  { label: "Average process efficiency gain", value: "30%" },
  { label: "Client engagements", value: "15+" }
];

export function MetricsBar() {
  return (
    <section className="grid gap-4 md:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-[28px] border border-slate-200 bg-white p-6 text-ink shadow-card">
          <div className="text-3xl font-bold text-slate-950">{metric.value}</div>
          <div className="mt-2 text-sm text-slate-600">{metric.label}</div>
        </div>
      ))}
    </section>
  );
}
