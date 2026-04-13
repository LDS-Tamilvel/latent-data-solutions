import { Card } from "@/components/ui/Card";

const services = [
  {
    title: "Power BI Dashboard Delivery",
    description: "End-to-end dashboard design, semantic modeling, stakeholder workshops, and deployment support."
  },
  {
    title: "Power Platform Automation",
    description: "Power Automate workflows, approval chains, alerts, and process orchestration for internal teams."
  },
  {
    title: "Analytics Engineering",
    description: "Clean schemas, KPI logic, spreadsheet rescue, and reporting layers built for scale."
  },
  {
    title: "Data Strategy Advisory",
    description: "Roadmaps for turning scattered operational data into a dependable decision system."
  }
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-700">Services</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Delivery across dashboards, automation, and insight systems.</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Structured delivery for organizations that need a polished reporting environment, cleaner business logic, and
          reliable decision support.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <Card key={service.title}>
            <h2 className="text-2xl font-semibold text-slate-950">{service.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
