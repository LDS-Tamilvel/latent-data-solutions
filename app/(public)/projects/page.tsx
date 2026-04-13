import { PowerBIEmbed } from "@/components/projects/PowerBIEmbed";

const reports = [
  {
    title: "Power BI Report 01",
    description:
      "Interactive executive reporting environment embedded directly into the portfolio. This section now focuses only on the live published reports you selected.",
    href: "https://app.powerbi.com/view?r=eyJrIjoiNzU4NWUyYjQtMWE3OC00OTIzLWI2MWQtMmFlMGFlN2MyOTQ2IiwidCI6IjkxNjM1MTAzLTM4YmMtNGU2MC04NDg2LWIyYzFlNjAxNjNiNiJ9"
  },
  {
    title: "Power BI Report 02",
    description:
      "Focused Power BI delivery view showing polished reporting design, clean navigation, and stakeholder-ready story flow.",
    href: "https://app.powerbi.com/view?r=eyJrIjoiNjdmZGUzYTUtOTUxNC00YjEzLTk2MzItOTM4ZmJlNDRhZWEwIiwidCI6IjkxNjM1MTAzLTM4YmMtNGU2MC04NDg2LWIyYzFlNjAxNjNiNiJ9"
  },
  {
    title: "Power BI Report 03",
    description:
      "A third published report slot for demonstrating business performance reporting, drill-down capability, and presentation quality.",
    href: "https://app.powerbi.com/view?r=eyJrIjoiOGYwNWMwYTMtMWNjZS00YWFlLWJiY2QtMTE3YzQ5OTkxYzhhIiwidCI6IjkxNjM1MTAzLTM4YmMtNGU2MC04NDg2LWIyYzFlNjAxNjNiNiJ9"
  }
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Projects</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Published Power BI reports and delivery quality.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The projects section now uses only your selected Power BI reports. Older generic dashboard placeholders and
          extra links have been removed to keep the experience precise, polished, and corporate.
        </p>
      </div>
      <div className="mt-12 grid gap-8">
        {reports.map((report) => (
          <PowerBIEmbed key={report.href} {...report} />
        ))}
      </div>
    </div>
  );
}
