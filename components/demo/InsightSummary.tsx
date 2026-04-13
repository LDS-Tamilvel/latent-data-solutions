import type { ColumnProfile } from "@/types/dataset";
import { Card } from "@/components/ui/Card";

interface InsightSummaryProps {
  summary: string;
  schema: ColumnProfile[];
}

export function InsightSummary({ summary, schema }: InsightSummaryProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-950">Dataset summary</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {schema.map((column) => (
          <span
            key={column.name}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs uppercase tracking-[0.18em] text-slate-600"
          >
            {column.name} · {column.type}
          </span>
        ))}
      </div>
    </Card>
  );
}
