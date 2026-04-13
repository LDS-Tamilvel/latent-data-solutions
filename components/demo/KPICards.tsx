import type { KPI } from "@/types/dataset";
import { Card } from "@/components/ui/Card";

interface KPICardsProps {
  kpis: KPI[];
}

export function KPICards({ kpis }: KPICardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.label}>
          <p className="text-sm text-slate-500">{kpi.label}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{kpi.value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{kpi.helper}</p>
        </Card>
      ))}
    </div>
  );
}
