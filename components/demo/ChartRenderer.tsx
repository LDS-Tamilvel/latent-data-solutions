"use client";

import { Bar, BarChart, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartConfig } from "@/types/dataset";
import { Card } from "@/components/ui/Card";

const palette = ["#14b8a6", "#f97316", "#38bdf8", "#facc15", "#fb7185", "#818cf8"];

interface ChartRendererProps {
  chart: ChartConfig;
}

export function ChartRenderer({ chart }: ChartRendererProps) {
  return (
    <Card className="h-[360px]">
      <h3 className="text-lg font-semibold text-slate-950">{chart.title}</h3>
      <div className="mt-6 h-[270px]">
        <ResponsiveContainer width="100%" height="100%">
          {chart.type === "bar" ? (
            <BarChart data={chart.data}>
              <XAxis dataKey={chart.categoryKey} stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Bar dataKey={chart.dataKey} fill="#2563eb" radius={[12, 12, 0, 0]} />
            </BarChart>
          ) : chart.type === "line" ? (
            <LineChart data={chart.data}>
              <XAxis dataKey={chart.categoryKey} stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey={chart.dataKey} stroke="#0f766e" strokeWidth={3} dot={false} />
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie data={chart.data} dataKey={chart.dataKey} nameKey={chart.categoryKey} outerRadius={95} innerRadius={55}>
                {chart.data.map((entry, index) => (
                  <Cell key={`${entry[chart.categoryKey]}-${index}`} fill={palette[index % palette.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
