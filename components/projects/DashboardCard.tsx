import { Card } from "@/components/ui/Card";

interface DashboardCardProps {
  title: string;
  description: string;
  outcome: string;
}

export function DashboardCard({ title, description, outcome }: DashboardCardProps) {
  return (
    <Card className="h-full border-slate-200/30 bg-white/75 text-ink">
      <h3 className="text-2xl font-semibold text-ink">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
      <div className="mt-6 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white">{outcome}</div>
    </Card>
  );
}
